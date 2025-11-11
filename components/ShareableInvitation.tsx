'use client';

import { IUserTemplate } from '@/lib/models/UserTemplate';

interface ShareableInvitationProps {
  template: IUserTemplate;
}

export default function ShareableInvitation({ template }: ShareableInvitationProps) {
  const { weddingDetails } = template;

  const handleSaveImage = () => {
    // This will trigger browser's save functionality
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Wedding Invitation - ${weddingDetails.brideName} & ${weddingDetails.groomName}`,
          text: `You're invited to our wedding! ${weddingDetails.brideName} & ${weddingDetails.groomName}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-25 to-purple-50">
      {/* Floating Action Buttons */}
      <div className="fixed top-6 right-6 z-50 flex gap-3">
        <button
          onClick={handleShare}
          className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all"
          title="Share Invitation"
        >
          📤
        </button>
        <button
          onClick={handleSaveImage}
          className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all"
          title="Download/Print"
        >
          💾
        </button>
      </div>

      <div className="max-w-md mx-auto bg-gradient-to-br from-orange-100 via-pink-50 to-purple-100 min-h-screen relative">
        <div className="p-6 space-y-6">
          
          {/* Religious Header */}
          {weddingDetails.hindiShloka && (
            <div className="text-center space-y-3 py-4">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white shadow-lg flex items-center justify-center">
                <img src="/images/ganesh.svg" alt="Ganesh" className="w-12 h-12" />
              </div>
              <div className="text-base font-bold text-orange-800" style={{ color: weddingDetails.accentTextColor }}>
                {weddingDetails.hindiShloka}
              </div>
              {weddingDetails.englishTranslation && (
                <div className="text-sm text-gray-700 italic px-4">
                  {weddingDetails.englishTranslation}
                </div>
              )}
            </div>
          )}

          <div className="text-center space-y-4">
            <div className="text-sm uppercase tracking-wider text-gray-600 font-medium px-4">
              {weddingDetails.message}
            </div>
            
            {/* Couple Names with Family Info */}
            <div className="space-y-6">
              {/* Bride */}
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-3xl font-serif font-bold text-center" style={{ color: weddingDetails.textColor }}>
                  {weddingDetails.brideTitle && `${weddingDetails.brideTitle} `}{weddingDetails.brideName}
                </div>
                {(weddingDetails.brideFatherName || weddingDetails.brideMotherName) && (
                  <div className="text-sm text-gray-700 mt-2 text-center">
                    Daughter of {weddingDetails.brideFatherName && `${weddingDetails.brideFatherName}`}
                    {weddingDetails.brideFatherName && weddingDetails.brideMotherName && ' & '}
                    {weddingDetails.brideMotherName && `${weddingDetails.brideMotherName}`}
                  </div>
                )}
              </div>
              
              <div className="text-2xl font-light text-center" style={{ color: weddingDetails.accentTextColor }}>
                &
              </div>
              
              {/* Groom */}
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-3xl font-serif font-bold text-center" style={{ color: weddingDetails.textColor }}>
                  {weddingDetails.groomTitle && `${weddingDetails.groomTitle} `}{weddingDetails.groomName}
                </div>
                {(weddingDetails.groomFatherName || weddingDetails.groomMotherName) && (
                  <div className="text-sm text-gray-700 mt-2 text-center">
                    Son of {weddingDetails.groomFatherName && `${weddingDetails.groomFatherName}`}
                    {weddingDetails.groomFatherName && weddingDetails.groomMotherName && ' & '}
                    {weddingDetails.groomMotherName && `${weddingDetails.groomMotherName}`}
                  </div>
                )}
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="text-3xl py-2" style={{ color: weddingDetails.accentTextColor }}>
              ❈ ❋ ❈
            </div>
          </div>

          {/* Main Wedding Details */}
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 text-center space-y-3 shadow-lg">
            <div className="text-lg font-bold text-gray-800 uppercase tracking-wider">Wedding Ceremony</div>
            <div className="text-xl font-medium">
              {new Date(weddingDetails.weddingDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
            <div className="text-base text-gray-700">{weddingDetails.weddingTime}</div>
            
            {/* Venue with Location Icon */}
            <div className="space-y-2 pt-2">
              <div className="font-semibold text-lg text-gray-800">{weddingDetails.weddingVenue}</div>
              {weddingDetails.weddingAddress && (
                <div className="text-sm text-gray-600">{weddingDetails.weddingAddress}</div>
              )}
              {weddingDetails.weddingLocationLink && (
                <a 
                  href={weddingDetails.weddingLocationLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1 rounded-full"
                >
                  📍 View Location
                </a>
              )}
            </div>
          </div>

          {/* Events */}
          {(weddingDetails.mehndiDate || weddingDetails.haldiDate || weddingDetails.cocktailDate || weddingDetails.receptionDate) && (
            <div className="space-y-4">
              <div className="text-center text-base font-bold text-gray-800 uppercase tracking-wider">
                ✨ Ceremonies ✨
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Mehndi */}
                {weddingDetails.mehndiDate && (
                  <div className="bg-gradient-to-r from-yellow-200 to-orange-200 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-orange-900 text-base">🌺 MEHNDI</div>
                        <div className="text-orange-800 text-sm">{new Date(weddingDetails.mehndiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.mehndiTime && <div className="text-orange-700 text-sm">{weddingDetails.mehndiTime}</div>}
                        {weddingDetails.mehndiVenue && <div className="text-orange-800 font-medium text-sm">{weddingDetails.mehndiVenue}</div>}
                      </div>
                      {weddingDetails.mehndiLocationLink && (
                        <a href={weddingDetails.mehndiLocationLink} target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:text-orange-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Haldi */}
                {weddingDetails.haldiDate && (
                  <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-yellow-900 text-base">🌻 HALDI</div>
                        <div className="text-yellow-800 text-sm">{new Date(weddingDetails.haldiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.haldiTime && <div className="text-yellow-700 text-sm">{weddingDetails.haldiTime}</div>}
                        {weddingDetails.haldiVenue && <div className="text-yellow-800 font-medium text-sm">{weddingDetails.haldiVenue}</div>}
                      </div>
                      {weddingDetails.haldiLocationLink && (
                        <a href={weddingDetails.haldiLocationLink} target="_blank" rel="noopener noreferrer" className="text-yellow-700 hover:text-yellow-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Cocktail */}
                {weddingDetails.cocktailDate && (
                  <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-purple-900 text-base">🍸 COCKTAIL</div>
                        <div className="text-purple-800 text-sm">{new Date(weddingDetails.cocktailDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.cocktailTime && <div className="text-purple-700 text-sm">{weddingDetails.cocktailTime}</div>}
                        {weddingDetails.cocktailVenue && <div className="text-purple-800 font-medium text-sm">{weddingDetails.cocktailVenue}</div>}
                      </div>
                      {weddingDetails.cocktailLocationLink && (
                        <a href={weddingDetails.cocktailLocationLink} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Reception */}
                {weddingDetails.receptionDate && (
                  <div className="bg-gradient-to-r from-blue-200 to-indigo-200 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-blue-900 text-base">🎉 RECEPTION</div>
                        <div className="text-blue-800 text-sm">{new Date(weddingDetails.receptionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.receptionTime && <div className="text-blue-700 text-sm">{weddingDetails.receptionTime}</div>}
                        {weddingDetails.receptionVenue && <div className="text-blue-800 font-medium text-sm">{weddingDetails.receptionVenue}</div>}
                      </div>
                      {weddingDetails.receptionLocationLink && (
                        <a href={weddingDetails.receptionLocationLink} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* RSVP Section */}
          {(weddingDetails.rsvpPhone || weddingDetails.rsvpEmail) && (
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 text-center space-y-3 shadow-lg">
              <div className="text-base font-bold text-gray-800 uppercase tracking-wider">
                💌 Please RSVP 💌
              </div>
              {weddingDetails.rsvpPhone && (
                <a href={`tel:${weddingDetails.rsvpPhone}`} className="block text-sm text-blue-600 hover:text-blue-800">
                  📞 {weddingDetails.rsvpPhone}
                </a>
              )}
              {weddingDetails.rsvpEmail && (
                <a href={`mailto:${weddingDetails.rsvpEmail}`} className="block text-sm text-blue-600 hover:text-blue-800">
                  ✉️ {weddingDetails.rsvpEmail}
                </a>
              )}
            </div>
          )}

          {/* Footer Decoration */}
          <div className="text-center pt-4 pb-8">
            <div className="text-lg" style={{ color: weddingDetails.accentTextColor }}>
              ❋ ❈ ❋ ❈ ❋
            </div>
            <div className="text-xs text-gray-500 mt-4">
              Created with Wedding Invites
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}