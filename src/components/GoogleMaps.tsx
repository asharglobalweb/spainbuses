import React from "react";

interface GoogleMapsProps {
  height?: string;
}

const GoogleMaps: React.FC<GoogleMapsProps> = ({ height = "400px" }) => {
  return (
    <div style={{ width: "100%", height }}>
      <iframe
        title="Spain Buses - Madrid Office Location"
        width="100%"
        height="100%"
        style={{ border: 0, borderRadius: "8px" }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d759.5640974484813!2d-3.69352652408218!3d40.403170614868316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4227e668e0dcef%3A0xb428194433d094d!2sBramante%20Vita%20SL!5e0!3m2!1sen!2sae!4v1762425595660!5m2!1sen!2sae"
      ></iframe>
    </div>
  );
};

export default GoogleMaps;
