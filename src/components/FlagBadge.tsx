import React from 'react';

interface FlagBadgeProps {
  code: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-5 h-3.5',
  md: 'w-7 h-[18px]',
  lg: 'w-10 h-[26px]',
};

export const FlagBadge: React.FC<FlagBadgeProps> = ({
  code,
  size = 'sm',
  className = '',
}) => {
  const dim = SIZE_CLASSES[size];

  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden border border-[#171614]/15 align-middle ${dim} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 30 20" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        {code === 'ENG' && (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <rect x="12.5" width="5" height="20" fill="#CE1124" />
            <rect y="7.5" width="30" height="5" fill="#CE1124" />
          </>
        )}
        {code === 'NED' && (
          <>
            <rect width="30" height="6.7" fill="#AE1C28" />
            <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
            <rect y="13.3" width="30" height="6.7" fill="#21468B" />
          </>
        )}
        {code === 'SCO' && (
          <>
            <rect width="30" height="20" fill="#005EB8" />
            <path d="M0 0 L30 20 M30 0 L0 20" stroke="#FFFFFF" strokeWidth="4" />
          </>
        )}
        {code === 'WAL' && (
          <>
            <rect width="30" height="10" fill="#FFFFFF" />
            <rect y="10" width="30" height="10" fill="#00AB39" />
            <path
              d="M9 12 C11 7, 16 6, 20 8 C22 9, 23 11, 21 13 C18 14, 15 12, 13 14 C11 14, 9 13, 9 12 Z"
              fill="#D30731"
            />
          </>
        )}
        {code === 'NIR' && (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <rect x="12.5" width="5" height="20" fill="#CE1124" />
            <rect y="7.5" width="30" height="5" fill="#CE1124" />
            <circle cx="15" cy="10" r="2.2" fill="#FFFFFF" />
            <path d="M15 8 L16.5 11.2 L13.5 11.2 Z" fill="#CE1124" />
          </>
        )}
        {code === 'GER' && (
          <>
            <rect width="30" height="6.7" fill="#171614" />
            <rect y="6.7" width="30" height="6.6" fill="#DD0000" />
            <rect y="13.3" width="30" height="6.7" fill="#FFCE00" />
          </>
        )}
        {code === 'BEL' && (
          <>
            <rect width="10" height="20" fill="#171614" />
            <rect x="10" width="10" height="20" fill="#FAE042" />
            <rect x="20" width="10" height="20" fill="#ED2939" />
          </>
        )}
        {code === 'AUS' && (
          <>
            <rect width="30" height="20" fill="#00247D" />
            <rect width="13" height="10" fill="#00247D" />
            <path d="M0 0 L13 10 M13 0 L0 10" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M0 0 L13 10 M13 0 L0 10" stroke="#CC142B" strokeWidth="1" />
            <rect x="5" width="3" height="10" fill="#FFFFFF" />
            <rect y="3.5" width="13" height="3" fill="#FFFFFF" />
            <rect x="5.7" width="1.6" height="10" fill="#CC142B" />
            <rect y="4.2" width="13" height="1.6" fill="#CC142B" />
            <circle cx="22" cy="5.5" r="1.2" fill="#FFFFFF" />
            <circle cx="25" cy="9.5" r="1.1" fill="#FFFFFF" />
            <circle cx="21" cy="14" r="1.2" fill="#FFFFFF" />
            <circle cx="17.5" cy="9.5" r="1" fill="#FFFFFF" />
          </>
        )}
        {code === 'AUT' && (
          <>
            <rect width="30" height="6.7" fill="#ED2939" />
            <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
            <rect y="13.3" width="30" height="6.7" fill="#ED2939" />
          </>
        )}
        {code === 'POL' && (
          <>
            <rect width="30" height="10" fill="#FFFFFF" />
            <rect y="10" width="30" height="10" fill="#DC143C" />
          </>
        )}
        {code === 'IRL' && (
          <>
            <rect width="10" height="20" fill="#169B62" />
            <rect x="10" width="10" height="20" fill="#FFFFFF" />
            <rect x="20" width="10" height="20" fill="#FF883E" />
          </>
        )}
        {code === 'CAN' && (
          <>
            <rect width="7.5" height="20" fill="#FF0000" />
            <rect x="7.5" width="15" height="20" fill="#FFFFFF" />
            <rect x="22.5" width="7.5" height="20" fill="#FF0000" />
            <path d="M15 5 L16.2 8.2 L19 7.8 L17 10.5 L18 12.2 L15.5 11.8 L15.5 15 L14.5 15 L14.5 11.8 L12 12.2 L13 10.5 L11 7.8 L13.8 8.2 Z" fill="#FF0000" />
          </>
        )}
        {code === 'ITA' && (
          <>
            <rect width="10" height="20" fill="#009246" />
            <rect x="10" width="10" height="20" fill="#FFFFFF" />
            <rect x="20" width="10" height="20" fill="#CE2B37" />
          </>
        )}
        {code === 'USA' && (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            {[0, 3.08, 6.16, 9.24, 12.32, 15.4, 18.48].map((y) => (
              <rect key={y} y={y} width="30" height="1.54" fill="#B22234" />
            ))}
            <rect width="13" height="10.8" fill="#3C3B6E" />
            <circle cx="3.2" cy="3" r="0.8" fill="#FFFFFF" />
            <circle cx="6.5" cy="3" r="0.8" fill="#FFFFFF" />
            <circle cx="9.8" cy="3" r="0.8" fill="#FFFFFF" />
            <circle cx="4.8" cy="5.5" r="0.8" fill="#FFFFFF" />
            <circle cx="8.2" cy="5.5" r="0.8" fill="#FFFFFF" />
            <circle cx="3.2" cy="8" r="0.8" fill="#FFFFFF" />
            <circle cx="6.5" cy="8" r="0.8" fill="#FFFFFF" />
            <circle cx="9.8" cy="8" r="0.8" fill="#FFFFFF" />
          </>
        )}
        {code === 'JPN' && (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <circle cx="15" cy="10" r="5.6" fill="#BC002D" />
          </>
        )}
        {code === 'SWE' && (
          <>
            <rect width="30" height="20" fill="#006AA7" />
            <rect x="9" width="4" height="20" fill="#FECC00" />
            <rect y="8" width="30" height="4" fill="#FECC00" />
          </>
        )}
        {code === 'CZE' && (
          <>
            <rect width="30" height="10" fill="#FFFFFF" />
            <rect y="10" width="30" height="10" fill="#D7141A" />
            <polygon points="0,0 14,10 0,20" fill="#11457E" />
          </>
        )}
        {code === 'POR' && (
          <>
            <rect width="12" height="20" fill="#006600" />
            <rect x="12" width="18" height="20" fill="#FF0000" />
            <circle cx="12" cy="10" r="3.4" fill="#FFCC00" />
            <circle cx="12" cy="10" r="2.2" fill="#FFFFFF" />
            <rect x="11" y="9" width="2" height="2.2" fill="#003399" />
          </>
        )}
        {code === 'CRO' && (
          <>
            <rect width="30" height="6.7" fill="#FF0000" />
            <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
            <rect y="13.3" width="30" height="6.7" fill="#171796" />
            <rect x="12.5" y="7" width="5" height="6" fill="#FF0000" />
            <rect x="13.75" y="7" width="1.25" height="1.5" fill="#FFFFFF" />
            <rect x="16.25" y="7" width="1.25" height="1.5" fill="#FFFFFF" />
            <rect x="12.5" y="8.5" width="1.25" height="1.5" fill="#FFFFFF" />
            <rect x="15" y="8.5" width="1.25" height="1.5" fill="#FFFFFF" />
            <rect x="13.75" y="10" width="1.25" height="1.5" fill="#FFFFFF" />
            <rect x="16.25" y="10" width="1.25" height="1.5" fill="#FFFFFF" />
          </>
        )}
        {code === 'NZL' && (
          <>
            <rect width="30" height="20" fill="#00247D" />
            <rect width="13" height="10" fill="#00247D" />
            <path d="M0 0 L13 10 M13 0 L0 10" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M0 0 L13 10 M13 0 L0 10" stroke="#CC142B" strokeWidth="1" />
            <rect x="5" width="3" height="10" fill="#FFFFFF" />
            <rect y="3.5" width="13" height="3" fill="#FFFFFF" />
            <rect x="5.7" width="1.6" height="10" fill="#CC142B" />
            <rect y="4.2" width="13" height="1.6" fill="#CC142B" />
            <circle cx="22.5" cy="4.8" r="1.4" fill="#FFFFFF" />
            <circle cx="22.5" cy="4.8" r="0.9" fill="#CC142B" />
            <circle cx="25.8" cy="9.2" r="1.3" fill="#FFFFFF" />
            <circle cx="25.8" cy="9.2" r="0.85" fill="#CC142B" />
            <circle cx="22.2" cy="14.8" r="1.5" fill="#FFFFFF" />
            <circle cx="22.2" cy="14.8" r="1.0" fill="#CC142B" />
            <circle cx="18.8" cy="9.5" r="1.2" fill="#FFFFFF" />
            <circle cx="18.8" cy="9.5" r="0.8" fill="#CC142B" />
          </>
        )}
        {code === 'RSA' && (
          <>
            <rect width="30" height="10" fill="#DE3831" />
            <rect y="10" width="30" height="10" fill="#002395" />
            <path d="M0 0 L13 10 L0 20 M13 10 L30 10" stroke="#FFFFFF" strokeWidth="5.4" fill="none" />
            <path d="M0 0 L13 10 L0 20 M13 10 L30 10" stroke="#007A4D" strokeWidth="3.4" fill="none" />
            <polygon points="0,3.2 8.8,10 0,16.8" fill="#FFB612" />
            <polygon points="0,4.8 6.8,10 0,15.2" fill="#000000" />
          </>
        )}
        {code === 'FRA' && (
          <>
            <rect width="10" height="20" fill="#002395" />
            <rect x="10" width="10" height="20" fill="#FFFFFF" />
            <rect x="20" width="10" height="20" fill="#ED2939" />
          </>
        )}
        {code === 'LVA' && (
          <>
            <rect width="30" height="8" fill="#9E3039" />
            <rect y="8" width="30" height="4" fill="#FFFFFF" />
            <rect y="12" width="30" height="8" fill="#9E3039" />
          </>
        )}
        {code === 'PHI' && (
          <>
            <rect width="30" height="10" fill="#0038A8" />
            <rect y="10" width="30" height="10" fill="#CE1126" />
            <polygon points="0,0 13,10 0,20" fill="#FFFFFF" />
            <circle cx="4.3" cy="10" r="2.2" fill="#FCD116" />
            <circle cx="1.8" cy="3.8" r="0.8" fill="#FCD116" />
            <circle cx="1.8" cy="16.2" r="0.8" fill="#FCD116" />
            <circle cx="9.6" cy="10" r="0.8" fill="#FCD116" />
          </>
        )}
        {code === 'ESP' && (
          <>
            <rect width="30" height="5" fill="#AA151B" />
            <rect y="5" width="30" height="10" fill="#F1BF00" />
            <rect y="15" width="30" height="5" fill="#AA151B" />
            <rect x="6" y="7.5" width="3.2" height="4.8" fill="#AA151B" />
            <rect x="6.7" y="8.2" width="1.8" height="3.2" fill="#F1BF00" />
          </>
        )}
        {code === 'LTU' && (
          <>
            <rect width="30" height="6.7" fill="#FDB913" />
            <rect y="6.7" width="30" height="6.6" fill="#006A44" />
            <rect y="13.3" width="30" height="6.7" fill="#C1272D" />
          </>
        )}
        {code === 'HKG' && (
          <>
            <rect width="30" height="20" fill="#DE2910" />
            <circle cx="15" cy="10" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="3 1.5" />
            <circle cx="15" cy="10" r="1.4" fill="#FFFFFF" />
          </>
        )}
        {code === 'SGP' && (
          <>
            <rect width="30" height="10" fill="#EF3340" />
            <rect y="10" width="30" height="10" fill="#FFFFFF" />
            <circle cx="6.8" cy="5" r="3" fill="#FFFFFF" />
            <circle cx="8" cy="5" r="2.7" fill="#EF3340" />
            <circle cx="9.2" cy="3.6" r="0.6" fill="#FFFFFF" />
            <circle cx="10.6" cy="5" r="0.6" fill="#FFFFFF" />
            <circle cx="9.2" cy="6.4" r="0.6" fill="#FFFFFF" />
          </>
        )}
        {code === 'CHN' && (
          <>
            <rect width="30" height="20" fill="#DE2910" />
            <circle cx="5.5" cy="5.5" r="2.2" fill="#FFDE00" />
            <circle cx="10" cy="3" r="0.7" fill="#FFDE00" />
            <circle cx="11.5" cy="5" r="0.7" fill="#FFDE00" />
            <circle cx="11.2" cy="7.4" r="0.7" fill="#FFDE00" />
            <circle cx="9.4" cy="9" r="0.7" fill="#FFDE00" />
          </>
        )}
        {code === 'IND' && (
          <>
            <rect width="30" height="6.7" fill="#FF9933" />
            <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
            <rect y="13.3" width="30" height="6.7" fill="#138808" />
            <circle cx="15" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.9" />
            <circle cx="15" cy="10" r="0.7" fill="#000080" />
          </>
        )}
        {code === 'KEN' && (
          <>
            <rect width="30" height="5.5" fill="#171614" />
            <rect y="5.5" width="30" height="1.2" fill="#FFFFFF" />
            <rect y="6.7" width="30" height="6.6" fill="#922529" />
            <rect y="13.3" width="30" height="1.2" fill="#FFFFFF" />
            <rect y="14.5" width="30" height="5.5" fill="#006600" />
            <ellipse cx="15" cy="10" rx="2.4" ry="4.8" fill="#922529" stroke="#FFFFFF" strokeWidth="0.8" />
            <line x1="15" y1="6.2" x2="15" y2="13.8" stroke="#171614" strokeWidth="1" />
          </>
        )}
        {code === 'NOR' && (
          <>
            <rect width="30" height="20" fill="#BA0C2F" />
            <rect x="8" width="5.5" height="20" fill="#FFFFFF" />
            <rect y="7.2" width="30" height="5.6" fill="#FFFFFF" />
            <rect x="9.3" width="2.9" height="20" fill="#00205B" />
            <rect y="8.5" width="30" height="3" fill="#00205B" />
          </>
        )}
        {code === 'HUN' && (
          <>
            <rect width="30" height="6.7" fill="#CD2A3E" />
            <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
            <rect y="13.3" width="30" height="6.7" fill="#436F4D" />
          </>
        )}
        {code === 'TUR' && (
          <>
            <rect width="30" height="20" fill="#E30A17" />
            <circle cx="12" cy="10" r="4.8" fill="#FFFFFF" />
            <circle cx="13.4" cy="10" r="3.8" fill="#E30A17" />
            <polygon points="18.2,8.4 19,10.8 17,9.3 19.5,9.3 17.5,10.8" fill="#FFFFFF" />
          </>
        )}
        {code === 'MAC' && (
          <>
            <rect width="30" height="20" fill="#00785E" />
            <circle cx="15" cy="11" r="3.6" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            <polygon points="15,6 15.8,8.2 14.2,8.2" fill="#FFFFFF" />
            <circle cx="15" cy="4.2" r="0.9" fill="#FFDE00" />
            <circle cx="12.2" cy="5.5" r="0.6" fill="#FFDE00" />
            <circle cx="17.8" cy="5.5" r="0.6" fill="#FFDE00" />
          </>
        )}
        {code === 'ARG' && (
          <>
            <rect width="30" height="6.7" fill="#74ACDF" />
            <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
            <rect y="13.3" width="30" height="6.7" fill="#74ACDF" />
            <circle cx="15" cy="10" r="2" fill="#F6B40E" />
          </>
        )}
      </svg>
    </span>
  );
};
