import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { dbConnect } from './db';
import { UserModel, IUser } from './models/User';
import { UserTemplateModel, IUserTemplate } from './models/UserTemplate';
import { WeddingDetails } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

export interface LoginResult {
  success: boolean;
  user?: AuthUser;
  token?: string;
  error?: string;
}

export interface SignupResult {
  success: boolean;
  user?: AuthUser;
  token?: string;
  error?: string;
}

async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): { userId: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    return decoded;
  } catch (error) {
    return null;
  }
}

function convertToAuthUser(user: IUser): AuthUser {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    phone: user.phone,
  };
}

export async function signup(email: string, password: string, name: string, phone?: string): Promise<SignupResult> {
  try {
    await dbConnect();

    const existingUser = await UserModel.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return { success: false, error: 'User already exists with this email' };
    }

    const hashedPassword = await hashPassword(password);

    const user = await UserModel.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      name,
      phone,
    });

    const authUser = convertToAuthUser(user);
    const token = generateToken(user._id.toString());

    return {
      success: true,
      user: authUser,
      token,
    };
  } catch (error) {
    console.error('Signup error:', error);
    return { success: false, error: 'Internal server error' };
  }
}

export async function login(email: string, password: string): Promise<LoginResult> {
  try {
    await dbConnect();

    const user = await UserModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return { success: false, error: 'Invalid email or password' };
    }

    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return { success: false, error: 'Invalid email or password' };
    }

    await UserModel.updateOne(
      { _id: user._id },
      { lastLogin: new Date().toISOString() }
    );

    const authUser = convertToAuthUser(user);
    const token = generateToken(user._id.toString());

    return {
      success: true,
      user: authUser,
      token,
    };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: 'Internal server error' };
  }
}

export async function getUserById(userId: string): Promise<AuthUser | null> {
  try {
    await dbConnect();
    const user = await UserModel.findById(userId);
    return user ? convertToAuthUser(user) : null;
  } catch (error) {
    console.error('Get user error:', error);
    return null;
  }
}

export async function getUserTemplates(userId: string): Promise<IUserTemplate[]> {
  try {
    await dbConnect();
    const templates = await UserTemplateModel.find({ 
      userId,
      paymentStatus: 'completed',
      isActive: true 
    }).sort({ purchasedAt: -1 });
    
    return templates;
  } catch (error) {
    console.error('Get user templates error:', error);
    return [];
  }
}

export async function createUserTemplate(
  userId: string,
  templateId: string,
  templateName: string,
  paymentIntentId: string,
  paymentAmount: number,
  weddingDetails: WeddingDetails
): Promise<IUserTemplate | null> {
  try {
    await dbConnect();

    const userTemplate = await UserTemplateModel.create({
      userId,
      templateId,
      templateName,
      weddingDetails,
      paymentIntentId,
      paymentAmount,
      paymentCurrency: 'USD',
      paymentStatus: 'completed',
    });

    return userTemplate;
  } catch (error) {
    console.error('Create user template error:', error);
    return null;
  }
}

export async function updateUserTemplate(
  templateId: string,
  userId: string,
  weddingDetails: WeddingDetails
): Promise<boolean> {
  try {
    await dbConnect();

    const result = await UserTemplateModel.updateOne(
      { _id: templateId, userId },
      {
        $set: {
          weddingDetails,
          lastModified: new Date().toISOString(),
        }
      }
    );

    return result.modifiedCount > 0;
  } catch (error) {
    console.error('Update user template error:', error);
    return false;
  }
}

export async function generateShareableLink(templateId: string, userId: string): Promise<string | null> {
  try {
    await dbConnect();

    const shareId = `invite-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const shareableLink = shareId;

    const result = await UserTemplateModel.updateOne(
      { _id: templateId, userId },
      {
        $set: {
          shareableLink,
          isExported: true,
          exportedAt: new Date().toISOString(),
        }
      }
    );

    if (result.modifiedCount > 0) {
      return shareableLink;
    }

    return null;
  } catch (error) {
    console.error('Generate shareable link error:', error);
    return null;
  }
}

export async function getTemplateByShareableLink(shareableLink: string): Promise<IUserTemplate | null> {
  try {
    await dbConnect();
    
    const template = await UserTemplateModel.findOne({ 
      shareableLink,
      isActive: true 
    }).populate('userId', 'name email');
    
    return template;
  } catch (error) {
    console.error('Get template by shareable link error:', error);
    return null;
  }
}

export async function getUserFromToken(token: string): Promise<IUser | null> {
  try {
    await dbConnect();
    
    const decoded = verifyToken(token);
    if (!decoded) {
      return null;
    }

    const user = await UserModel.findById(decoded.userId);
    return user;
  } catch (error) {
    console.error('Get user from token error:', error);
    return null;
  }
}