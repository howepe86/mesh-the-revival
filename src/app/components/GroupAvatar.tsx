import { ImageWithFallback } from './figma/ImageWithFallback';

interface GroupAvatarProps {
  members: string[];
  size?: number;
}

export function GroupAvatar({ members, size = 64 }: GroupAvatarProps) {
  const totalMembers = members.length;

  // For 7+ members: Mixed sizes, no overlap, all within bounds
  if (totalMembers >= 7) {
    return (
      <div 
        className="relative flex-shrink-0"
        style={{ width: size, height: size }}
      >
        {/* Large background circle (light gray) */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            backgroundColor: 'rgba(229, 231, 235, 0.5)',
          }}
        />
        
        {/* Center large photo */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.38,
            height: size * 0.38,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <ImageWithFallback
            src={members[0]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Top - Photo */}
        {members[1] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.24,
              height: size * 0.24,
              top: '8%',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <ImageWithFallback
              src={members[1]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Top right - Photo */}
        {members[2] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.22,
              height: size * 0.22,
              top: '18%',
              right: '10%',
            }}
          >
            <ImageWithFallback
              src={members[2]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Right - Photo */}
        {members[3] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.26,
              height: size * 0.26,
              top: '50%',
              right: '8%',
              transform: 'translateY(-50%)',
            }}
          >
            <ImageWithFallback
              src={members[3]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Bottom right - Photo */}
        {members[4] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.23,
              height: size * 0.23,
              bottom: '18%',
              right: '10%',
            }}
          >
            <ImageWithFallback
              src={members[4]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Bottom - Photo */}
        {members[5] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.24,
              height: size * 0.24,
              bottom: '8%',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <ImageWithFallback
              src={members[5]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Bottom left - Photo */}
        {members[6] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.22,
              height: size * 0.22,
              bottom: '18%',
              left: '10%',
            }}
          >
            <ImageWithFallback
              src={members[6]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Left - Photo */}
        {members[7] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.26,
              height: size * 0.26,
              top: '50%',
              left: '8%',
              transform: 'translateY(-50%)',
            }}
          >
            <ImageWithFallback
              src={members[7]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Top left - Photo */}
        {members[8] && (
          <div 
            className="absolute rounded-full overflow-hidden shadow-sm"
            style={{
              width: size * 0.23,
              height: size * 0.23,
              top: '18%',
              left: '10%',
            }}
          >
            <ImageWithFallback
              src={members[8]}
              alt="Member"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    );
  }
  
  // For less than 7 members: Cluster arrangement
  // Different layouts based on member count
  if (totalMembers === 1) {
    // Single member: centered
    return (
      <div 
        className="relative flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            backgroundColor: 'rgba(229, 231, 235, 0.4)',
          }}
        />
        
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.65,
            height: size * 0.65,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <ImageWithFallback
            src={members[0]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }
  
  if (totalMembers === 2) {
    // 2 members: slightly different sizes, side by side
    return (
      <div 
        className="relative flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            backgroundColor: 'rgba(229, 231, 235, 0.4)',
          }}
        />
        
        {/* Left circle - slightly larger */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.42,
            height: size * 0.42,
            top: '50%',
            left: '14%',
            transform: 'translate(0, -50%)',
          }}
        >
          <ImageWithFallback
            src={members[0]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Right circle - slightly smaller */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.38,
            height: size * 0.38,
            top: '50%',
            right: '14%',
            transform: 'translate(0, -50%)',
          }}
        >
          <ImageWithFallback
            src={members[1]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }
  
  if (totalMembers === 3) {
    // 3 members: triangle with slight size variations
    return (
      <div 
        className="relative flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            backgroundColor: 'rgba(229, 231, 235, 0.4)',
          }}
        />
        
        {/* Top circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.36,
            height: size * 0.36,
            top: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <ImageWithFallback
            src={members[0]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Bottom left circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.34,
            height: size * 0.34,
            bottom: '12%',
            left: '16%',
          }}
        >
          <ImageWithFallback
            src={members[1]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Bottom right circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.32,
            height: size * 0.32,
            bottom: '12%',
            right: '16%',
          }}
        >
          <ImageWithFallback
            src={members[2]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }
  
  if (totalMembers === 4) {
    // 4 members: one larger circle center, three smaller spread around it
    return (
      <div 
        className="relative flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            backgroundColor: 'rgba(229, 231, 235, 0.4)',
          }}
        />
        
        {/* Large center circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.40,
            height: size * 0.40,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <ImageWithFallback
            src={members[0]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Top right small circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.26,
            height: size * 0.26,
            top: '10%',
            right: '10%',
          }}
        >
          <ImageWithFallback
            src={members[1]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Right small circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.26,
            height: size * 0.26,
            top: '56%',
            right: '8%',
          }}
        >
          <ImageWithFallback
            src={members[2]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Bottom left small circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.26,
            height: size * 0.26,
            bottom: '8%',
            left: '14%',
          }}
        >
          <ImageWithFallback
            src={members[3]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }
  
  if (totalMembers === 5) {
    // 5 members: center + 4 around with slight size variations
    return (
      <div 
        className="relative flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            backgroundColor: 'rgba(229, 231, 235, 0.4)',
          }}
        />
        
        {/* Center circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.34,
            height: size * 0.34,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <ImageWithFallback
            src={members[0]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Top circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.26,
            height: size * 0.26,
            top: '8%',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <ImageWithFallback
            src={members[1]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Right circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.28,
            height: size * 0.28,
            top: '50%',
            right: '8%',
            transform: 'translateY(-50%)',
          }}
        >
          <ImageWithFallback
            src={members[2]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Bottom circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.27,
            height: size * 0.27,
            bottom: '8%',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <ImageWithFallback
            src={members[3]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Left circle */}
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.29,
            height: size * 0.29,
            top: '50%',
            left: '8%',
            transform: 'translateY(-50%)',
          }}
        >
          <ImageWithFallback
            src={members[4]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }
  
  // 6 members: center + 5 around with slight size variations
  return (
    <div 
      className="relative flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <div 
        className="absolute inset-0 rounded-full"
        style={{ 
          backgroundColor: 'rgba(229, 231, 235, 0.4)',
        }}
      />
      
      {/* Center circle */}
      <div 
        className="absolute rounded-full overflow-hidden shadow-sm"
        style={{
          width: size * 0.32,
          height: size * 0.32,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <ImageWithFallback
          src={members[0]}
          alt="Member"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Top circle */}
      <div 
        className="absolute rounded-full overflow-hidden shadow-sm"
        style={{
          width: size * 0.26,
          height: size * 0.26,
          top: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <ImageWithFallback
          src={members[1]}
          alt="Member"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Top right circle */}
      <div 
        className="absolute rounded-full overflow-hidden shadow-sm"
        style={{
          width: size * 0.24,
          height: size * 0.24,
          top: '20%',
          right: '10%',
        }}
      >
        <ImageWithFallback
          src={members[2]}
          alt="Member"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Bottom right circle */}
      <div 
        className="absolute rounded-full overflow-hidden shadow-sm"
        style={{
          width: size * 0.27,
          height: size * 0.27,
          bottom: '20%',
          right: '10%',
        }}
      >
        <ImageWithFallback
          src={members[3]}
          alt="Member"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Bottom circle */}
      <div 
        className="absolute rounded-full overflow-hidden shadow-sm"
        style={{
          width: size * 0.25,
          height: size * 0.25,
          bottom: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <ImageWithFallback
          src={members[4]}
          alt="Member"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Bottom left circle */}
      <div 
        className="absolute rounded-full overflow-hidden shadow-sm"
        style={{
          width: size * 0.28,
          height: size * 0.28,
          bottom: '20%',
          left: '10%',
        }}
      >
        <ImageWithFallback
          src={members[5]}
          alt="Member"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Top left circle */}
      {members[6] && (
        <div 
          className="absolute rounded-full overflow-hidden shadow-sm"
          style={{
            width: size * 0.23,
            height: size * 0.23,
            top: '20%',
            left: '10%',
          }}
        >
          <ImageWithFallback
            src={members[6]}
            alt="Member"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
}
