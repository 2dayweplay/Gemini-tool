import React, { useRef } from 'react';
import { EventDetails } from '../types';
import { EVENTS, FLAGS, CERTIFICATION_TRACKS } from '../constants/data';

interface FormSectionProps {
  details: EventDetails;
  onChange: (details: EventDetails) => void;
  onGenerate: () => void;
  onLogoUpload: (file: File) => void;
  logoPreview?: string;
  isGenerating: boolean;
  canGenerate: boolean;
}

export const FormSection: React.FC<FormSectionProps> = ({ details, onChange, onGenerate, onLogoUpload, logoPreview, isGenerating, canGenerate }) => {
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onChange({ ...details, [name]: value });
  };

  const handleEventChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const eventId = e.target.value;
    const selectedEvent = EVENTS.find(ev => ev.id === eventId);
    
    if (selectedEvent) {
      onChange({
        ...details,
        selectedEventId: eventId,
        name: selectedEvent.name,
        eventNumber: selectedEvent.eventNumber,
        subHeadline: selectedEvent.subHeadline,
        city: selectedEvent.city,
        country: selectedEvent.country,
        date: selectedEvent.date,
        venue: selectedEvent.venue,
        flag: selectedEvent.flag,
        certifications: selectedEvent.certifications
      });
    } else {
        onChange({ ...details, selectedEventId: '' });
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onLogoUpload(e.target.files[0]);
    }
  };

  const toggleCertification = (cert: string) => {
    const current = details.certifications || [];
    const updated = current.includes(cert)
      ? current.filter(c => c !== cert)
      : [...current, cert];
    onChange({ ...details, certifications: updated });
  };

  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 h-full flex flex-col overflow-y-auto max-h-[80vh] lg:max-h-none">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center mb-4">
            <svg className="w-5 h-5 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            2. Event Details
        </h2>
        
        <div className="space-y-4">
            
          {/* Logo Upload */}
          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 border-dashed">
            <label className="block text-sm font-medium text-slate-400 mb-2">Brand Logo (Required)</label>
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 bg-slate-800 rounded flex items-center justify-center overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all"
                onClick={() => logoInputRef.current?.click()}
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                  <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                )}
              </div>
              <div className="flex-1">
                <button 
                  onClick={() => logoInputRef.current?.click()}
                  className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded hover:bg-indigo-500/20 transition-colors"
                >
                  {logoPreview ? 'Change Logo' : 'Upload Logo'}
                </button>
                <input 
                  type="file" 
                  ref={logoInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleLogoChange}
                />
              </div>
            </div>
          </div>

          {/* Main Dropdowns */}
          <div className="grid grid-cols-1 gap-4">
             <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Select Event (Auto-fill)</label>
                <select
                  name="selectedEventId"
                  value={details.selectedEventId}
                  onChange={handleEventChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                >
                  <option value="">-- Choose an Event --</option>
                  {EVENTS.map(ev => (
                    <option key={ev.id} value={ev.id}>
                      {ev.name}
                    </option>
                  ))}
                </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Language</label>
                    <select
                      name="language"
                      value={details.language}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Spanish">Spanish</option>
                      <option value="English">English</option>
                      <option value="Portuguese">Portuguese</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Promotion Type</label>
                    <select
                      name="promotionType"
                      value={details.promotionType}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Ticket Sales">Ticket Sales</option>
                      <option value="Certification Sales">Certification Sales</option>
                      {CERTIFICATION_TRACKS.map((cert, idx) => (
                        <option key={idx} value={cert}>{cert}</option>
                      ))}
                    </select>
                </div>
            </div>
          </div>

          <hr className="border-slate-700 my-2" />

          {/* Editable Details */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">City</label>
            <input
              type="text"
              name="city"
              value={details.city}
              onChange={handleInputChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          
          <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-400 mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  value={details.country}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-400 mb-1">Flag</label>
                 <select
                    name="flag"
                    value={details.flag}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-xl text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    {Object.entries(FLAGS).map(([country, emoji]) => (
                        <option key={country} value={emoji}>{emoji}</option>
                    ))}
                    <option value="🏳️">🏳️</option>
                  </select>
              </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Date</label>
            <input
              type="text"
              name="date"
              value={details.date}
              onChange={handleInputChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Venue / Hotel</label>
            <input
              type="text"
              name="venue"
              value={details.venue}
              onChange={handleInputChange}
              placeholder="e.g. Sheraton Hotel"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {/* Certification Checklist */}
          {details.promotionType === 'Certification Sales' && (
              <div className="mt-2">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Included Certifications</label>
                  <div className="space-y-2 bg-slate-900 p-3 rounded-lg border border-slate-700 max-h-40 overflow-y-auto custom-scrollbar">
                    {CERTIFICATION_TRACKS.map((cert) => (
                      <label key={cert} className="flex items-start space-x-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={details.certifications.includes(cert)}
                          onChange={() => toggleCertification(cert)}
                          className="mt-1 w-4 h-4 rounded border-slate-600 bg-slate-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900"
                        />
                        <span className="text-xs text-slate-300 group-hover:text-white leading-tight">{cert}</span>
                      </label>
                    ))}
                  </div>
              </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Extra Instructions (Optional)</label>
            <textarea
              name="extraInstructions"
              value={details.extraInstructions || ''}
              onChange={(e) => onChange({ ...details, extraInstructions: e.target.value })}
              placeholder="e.g. Make the background darker, add a specific badge..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-y min-h-[80px]"
            />
          </div>

        </div>
      </div>

      <div className="mt-auto pt-4">
        <button
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          className={`w-full py-3 px-6 rounded-lg font-bold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg ${
            !canGenerate || isGenerating
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-indigo-500/25 hover:shadow-indigo-500/40 transform hover:-translate-y-0.5'
          }`}
        >
            {isGenerating ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                </>
            ) : (
                <>
                    <span>Generate Flyers</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </>
            )}
        </button>
        {!canGenerate && !isGenerating && (
            <p className="text-center text-slate-500 text-xs mt-3">
              {!logoPreview ? "Upload a brand logo to proceed." : "Upload at least one template image and fill details."}
            </p>
        )}
      </div>
    </div>
  );
};
