import React, { useId } from 'react';

/**
 * Cohesive boutique cafe vector food illustrations.
 * Self-contained, crisp at any size, instant load, zero broken URLs.
 */
function Steam({ x = 60, y = 26, color = '#C7B6A6' }) {
  return (
    <g stroke={color} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.72">
      <path d={`M${x - 10} ${y + 12} C${x - 14} ${y + 5}, ${x - 6} ${y}, ${x - 10} ${y - 6}`} />
      <path d={`M${x} ${y + 10} C${x - 4} ${y + 2}, ${x + 4} ${y - 4}, ${x} ${y - 10}`} />
      <path d={`M${x + 10} ${y + 12} C${x + 6} ${y + 5}, ${x + 14} ${y}, ${x + 10} ${y - 6}`} />
    </g>
  );
}

function HotCup({
  liquid = '#6D3E25',
  rim = '#FFF9F3',
  cup = '#FFFFFF',
  saucer = '#E9DDD0',
  latteArt = false,
  foamHeight = 0,
  cinnamon = false,
  mapleDrizzle = false,
  saltFlakes = false,
  wide = false,
  small = false,
}) {
  const scale = small ? 0.86 : 1;
  const cx = 60;
  const topY = wide ? 56 : 52;
  const cupW = wide ? 56 : 50;
  const cupH = wide ? 30 : 38;
  const left = cx - cupW / 2;
  const right = cx + cupW / 2;
  const botY = topY + cupH;

  return (
    <g transform={`translate(60,64) scale(${scale}) translate(-60,-64)`}>
      <Steam x={60} y={topY - 16} />
      {/* Soft shadow */}
      <ellipse cx="60" cy={botY + 12} rx={wide ? 36 : 33} ry="6" fill="#000" opacity="0.06" />
      {/* Saucer */}
      <ellipse cx="60" cy={botY + 6} rx={wide ? 38 : 34} ry="7.5" fill={saucer} />
      <ellipse cx="60" cy={botY + 4} rx={wide ? 31 : 27} ry="4.5" fill="#F8F2EA" opacity="0.85" />
      {/* Handle */}
      <path
        d={`M${right - 2} ${topY + 6} C${right + 17} ${topY + 6}, ${right + 17} ${topY + cupH - 8}, ${right - 4} ${topY + cupH - 7}`}
        fill="none"
        stroke={cup}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d={`M${right - 2} ${topY + 6} C${right + 17} ${topY + 6}, ${right + 17} ${topY + cupH - 8}, ${right - 4} ${topY + cupH - 7}`}
        fill="none"
        stroke="#D8C9BA"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Cup body */}
      <path
        d={`M${left} ${topY} L${right} ${topY} C${right} ${botY + 2}, ${right - 8} ${botY + 7}, 60 ${botY + 7} C${left + 8} ${botY + 7}, ${left} ${botY + 2}, ${left} ${topY} Z`}
        fill={cup}
        stroke="#DACBB9"
        strokeWidth="1.4"
      />
      {/* Subtle cup shadow */}
      <path
        d={`M60 ${topY + 4} L${right - 1} ${topY + 4} C${right - 1} ${botY + 1}, ${right - 9} ${botY + 6}, 60 ${botY + 6} Z`}
        fill="#E9DDD0"
        opacity="0.32"
      />
      {/* Foam dome for cappuccino */}
      {foamHeight > 0 && (
        <ellipse cx="60" cy={topY - 1} rx={cupW / 2 - 2} ry={foamHeight} fill="#FFFBF5" stroke="#EADFD3" strokeWidth="1" />
      )}
      {/* Cup rim */}
      <ellipse cx="60" cy={topY} rx={cupW / 2} ry="8.5" fill={rim} stroke="#DACBB9" strokeWidth="1.3" />
      {/* Liquid surface */}
      <ellipse cx="60" cy={topY} rx={cupW / 2 - 4} ry="6.2" fill={liquid} />
      {/* Crema highlight */}
      {!latteArt && !mapleDrizzle && (
        <path
          d={`M${left + 10} ${topY - 1} C${left + 16} ${topY - 4}, ${right - 18} ${topY - 4}, ${right - 12} ${topY - 1}`}
          fill="none"
          stroke="#FFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.28"
        />
      )}
      {/* Latte art heart */}
      {latteArt && (
        <path
          d="M60 56 C60 56 51 51.5 53 49.2 C54.7 47.2 58 48.2 60 50.8 C62 48.2 65.3 47.2 67 49.2 C69 51.5 60 56 60 56 Z"
          fill="#FFFDF9"
          opacity="0.95"
          transform="translate(0, 0.5)"
        />
      )}
      {/* Maple drizzle */}
      {mapleDrizzle && (
        <g stroke="#B8621B" strokeWidth="2.1" strokeLinecap="round" fill="none">
          <path d="M44 51 C50 47, 54 55, 60 51 C66 47, 70 55, 76 51" />
          <path d="M48 54 C54 51, 66 51, 72 54" strokeWidth="1.5" opacity="0.8" />
        </g>
      )}
      {/* Cinnamon stick & dusting */}
      {cinnamon && (
        <g>
          <rect
            x="64"
            y="29"
            width="6.5"
            height="27"
            rx="2.6"
            fill="#8D4D26"
            transform="rotate(24 67 42)"
          />
          <rect
            x="65.5"
            y="29.5"
            width="2"
            height="25"
            rx="1"
            fill="#B56E40"
            opacity="0.55"
            transform="rotate(24 67 42)"
          />
          <circle cx="53" cy="51" r="1.2" fill="#7D3E1C" opacity="0.7" />
          <circle cx="57" cy="53" r="1" fill="#7D3E1C" opacity="0.6" />
          <circle cx="62" cy="50" r="1.1" fill="#7D3E1C" opacity="0.65" />
          <circle cx="56" cy="49.5" r="0.9" fill="#7D3E1C" opacity="0.5" />
        </g>
      )}
      {/* Sea salt crystals */}
      {saltFlakes && (
        <g fill="#FFFFFF" opacity="0.95">
          <polygon points="52,50 54,48 56,50 54,52" />
          <polygon points="62,53 64,51.2 66,53 64,54.8" />
          <polygon points="58,49 59.5,47.5 61,49 59.5,50.5" />
        </g>
      )}
    </g>
  );
}

function IcedGlass({
  topLayer = '#7A4726',
  midLayer = null,
  botLayer = '#EEDCC7',
  strawColor = '#3A6B7C',
  whipped = false,
  chips = false,
  sauceDrizzle = false,
  cinnamon = false,
  mapleDrizzle = false,
  saltFlakes = false,
  hazelnut = false,
}) {
  const clipId = `glass-clip-${useId().replace(/:/g, '')}`;
  return (
    <g>
      {/* Shadow */}
      <ellipse cx="60" cy="106" rx="22" ry="4.5" fill="#000" opacity="0.06" />
      {/* Straw */}
      <path
        d="M66 44 L73 16"
        stroke={strawColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path d="M66 44 L73 16" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />

      {/* Glass outer clip */}
      <defs>
        <clipPath id={clipId}>
          <path d="M39 40 L81 40 L76 99 C75.7 101.5 73.5 103 71 103 L49 103 C46.5 103 44.3 101.5 44 99 Z" />
        </clipPath>
      </defs>

      {/* Glass liquid fill */}
      <g clipPath={`url(#${clipId})`}>
        {/* Bottom layer */}
        <rect x="36" y="40" width="48" height="66" fill={botLayer} />
        {/* Middle layer if triple */}
        {midLayer && <rect x="36" y="61" width="48" height="23" fill={midLayer} />}
        {/* Top layer */}
        <rect x="36" y="40" width="48" height={midLayer ? 25 : 34} fill={topLayer} />
        {/* Organic wave divider */}
        <path
          d={
            midLayer
              ? 'M36 64 Q48 59, 60 64 T84 64 L84 69 L36 69 Z'
              : 'M36 72 Q48 66, 60 72 T84 72 L84 78 L36 78 Z'
          }
          fill={midLayer || botLayer}
          opacity="0.55"
        />
        {/* Sauce drizzle inside glass */}
        {sauceDrizzle && (
          <path
            d="M42 48 C48 62, 46 72, 50 96 M74 46 C68 62, 72 74, 67 98 M58 46 C55 62, 62 72, 56 96"
            stroke="#3C1E10"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
        )}
        {mapleDrizzle && (
          <path
            d="M43 52 C48 68, 46 76, 51 96 M73 50 C67 66, 70 76, 65 95"
            stroke="#B8621B"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
        )}
        {/* Ice cubes */}
        <rect
          x="45"
          y="49"
          width="13"
          height="12"
          rx="3"
          fill="#FFFFFF"
          opacity="0.48"
          transform="rotate(-12 51 55)"
        />
        <rect
          x="60"
          y="51"
          width="13"
          height="12"
          rx="3"
          fill="#FFFFFF"
          opacity="0.44"
          transform="rotate(14 66 57)"
        />
        <rect
          x="52"
          y="64"
          width="12"
          height="11"
          rx="3"
          fill="#FFFFFF"
          opacity="0.34"
          transform="rotate(6 58 69)"
        />
        {/* Choco chips inside */}
        {chips && (
          <g fill="#2E180C">
            <circle cx="48" cy="78" r="2.2" />
            <circle cx="62" cy="84" r="2.5" />
            <circle cx="55" cy="91" r="2" />
            <circle cx="70" cy="74" r="2.1" />
            <circle cx="58" cy="68" r="1.8" />
          </g>
        )}
        {/* Gloss highlight */}
        <path d="M43 44 L47 98" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.28" />
      </g>

      {/* Glass outline */}
      <path
        d="M39 40 L81 40 L76 99 C75.7 101.5 73.5 103 71 103 L49 103 C46.5 103 44.3 101.5 44 99 Z"
        fill="none"
        stroke="#C9B9A6"
        strokeWidth="1.8"
      />
      <ellipse cx="60" cy="40" rx="21" ry="3.8" fill="none" stroke="#C9B9A6" strokeWidth="1.4" />

      {/* Whipped cream swirl */}
      {whipped && (
        <g>
          <path
            d="M38 41 C38 33, 47 32, 48 32 C49 25, 56 23, 60 20 C64 23, 71 25, 72 32 C73 32, 82 33, 82 41 Z"
            fill="#FFFDF9"
            stroke="#E3D7C8"
            strokeWidth="1.3"
          />
          <path d="M48 35 C55 31, 66 32, 74 36" fill="none" stroke="#EAE0D2" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M48 34 L57 25 M58 36 L67 27"
            stroke="#4A2715"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
          {chips && (
            <g fill="#2E180C">
              <circle cx="52" cy="31" r="1.7" />
              <circle cx="63" cy="27" r="1.7" />
              <circle cx="68" cy="34" r="1.6" />
              <circle cx="58" cy="34" r="1.5" />
            </g>
          )}
        </g>
      )}

      {/* Cinnamon stick */}
      {cinnamon && (
        <rect x="44" y="21" width="6" height="24" rx="2.2" fill="#8D4D26" transform="rotate(-18 47 33)" />
      )}

      {/* Salt crystals */}
      {saltFlakes && (
        <g fill="#FFFFFF">
          <polygon points="48,37 50,35 52,37 50,39" />
          <polygon points="62,38 64,36 66,38 64,40" />
        </g>
      )}

      {/* Decorative hazelnuts */}
      {hazelnut && (
        <g>
          <ellipse cx="83" cy="96" rx="8.5" ry="7.2" fill="#9E6230" />
          <ellipse cx="83" cy="100" rx="7.6" ry="3.6" fill="#C79263" />
          <circle cx="83" cy="91" r="1.5" fill="#5E3514" />
        </g>
      )}
    </g>
  );
}

export default function FoodArt({ art, className = 'w-28 h-28' }) {
  const renderArt = () => {
    switch (art) {
      case 'espresso':
        return <HotCup liquid="#3B1E10" small />;
      case 'americano':
        return <HotCup liquid="#4A2715" />;
      case 'cappuccino':
        return <HotCup liquid="#C99B72" foamHeight={9.5} rim="#FFFDF9" />;
      case 'latte':
        return <HotCup liquid="#A97149" latteArt wide />;
      case 'flat-white':
        return <HotCup liquid="#945B35" latteArt wide small />;
      case 'affogato':
        return (
          <g>
            <ellipse cx="60" cy="99" rx="28" ry="5" fill="#000" opacity="0.06" />
            {/* Espresso glass */}
            <path d="M35 60 L85 60 L77 92 C76 96 72 98 67 98 L53 98 C48 98 44 96 43 92 Z" fill="#FFFDF9" stroke="#DACBB9" strokeWidth="1.6" />
            {/* Espresso pool */}
            <path d="M38 72 L82 72 L76 91 C75.5 94 72 96 67 96 L53 96 C48 96 44.5 94 44 91 Z" fill="#4A2614" />
            {/* Vanilla ice cream scoop */}
            <circle cx="60" cy="56" r="17" fill="#FFF6DC" stroke="#E5D5B2" strokeWidth="1.4" />
            <ellipse cx="53" cy="50" rx="5" ry="3" fill="#FFFFFF" opacity="0.7" />
            {/* Warm espresso pour over scoop */}
            <path d="M52 40 C58 38, 65 40, 68 46 C71 52, 66 56, 65 62 C64 67, 67 70, 60 72 C53 72, 56 61, 52 57 C48 53, 47 45, 52 40 Z" fill="#5A2F18" opacity="0.88" />
            {/* Little vanilla specks */}
            <circle cx="49" cy="58" r="0.9" fill="#9E7E53" />
            <circle cx="71" cy="61" r="0.9" fill="#9E7E53" />
          </g>
        );
      case 'cinnamon-latte':
        return <HotCup liquid="#B27A4E" cinnamon />;
      case 'maple-latte':
        return <HotCup liquid="#AD6E3B" mapleDrizzle wide />;
      case 'salted-maple':
        return <HotCup liquid="#8B4D25" mapleDrizzle saltFlakes />;

      // Cold Beverages
      case 'cold-coffee':
        return <IcedGlass topLayer="#6D4023" botLayer="#EAD5BC" strawColor="#3A6B7C" />;
      case 'hazelnut-coffee':
        return <IcedGlass topLayer="#7D4A27" botLayer="#E8CFAF" strawColor="#8C5327" hazelnut />;
      case 'choco-chip-frappe':
        return <IcedGlass topLayer="#7B4C30" botLayer="#D5B293" strawColor="#4F7747" whipped chips sauceDrizzle />;
      case 'choco-bomb-frappe':
        return <IcedGlass topLayer="#492614" botLayer="#8F5B3A" strawColor="#2E180C" whipped sauceDrizzle />;
      case 'iced-cinnamon':
        return <IcedGlass topLayer="#9E653B" botLayer="#F2E4D1" strawColor="#A6562E" cinnamon />;
      case 'iced-maple-latte':
        return <IcedGlass topLayer="#9C5D2D" botLayer="#F5E9D6" strawColor="#B8621B" mapleDrizzle />;
      case 'iced-salted-maple':
        return <IcedGlass topLayer="#82461F" botLayer="#EAD6BE" strawColor="#3A6B7C" mapleDrizzle saltFlakes />;
      case 'vietnamese-coffee':
        return <IcedGlass topLayer="#512611" botLayer="#FFF6DC" strawColor="#9C6B30" />;

      // Hojicha & Matcha
      case 'hojicha':
        return <IcedGlass topLayer="#8D5A36" botLayer="#F5EAD8" strawColor="#6E4427" />;
      case 'matcha':
        return <IcedGlass topLayer="#6E9A54" botLayer="#F6F3EB" strawColor="#4F7747" />;
      case 'strawberry-matcha':
        return (
          <IcedGlass
            topLayer="#6C9A51"
            midLayer="#FAF6EE"
            botLayer="#DC5B70"
            strawColor="#B53E53"
          />
        );

      // Cakes
      case 'banana-bread':
        return (
          <g>
            <ellipse cx="60" cy="98" rx="38" ry="6" fill="#000" opacity="0.06" />
            {/* Back slice */}
            <path d="M26 52 C26 32, 82 28, 86 48 L88 86 C88 90, 84 93, 79 93 L33 93 C28 93, 25 89, 25 85 Z" fill="#8C5225" />
            {/* Front slice */}
            <path d="M32 56 C32 34, 92 32, 92 56 L92 88 C92 92, 89 95, 84 95 L38 95 C34 95, 31 92, 31 88 Z" fill="#C98A4E" stroke="#8C5225" strokeWidth="1.6" />
            {/* Top crust */}
            <path d="M32 54 C32 34, 92 32, 92 54 C85 45, 39 45, 32 54 Z" fill="#7D431A" />
            {/* Chocolate chips */}
            <circle cx="48" cy="64" r="3" fill="#472412" />
            <circle cx="67" cy="59" r="3.2" fill="#472412" />
            <circle cx="77" cy="73" r="2.8" fill="#472412" />
            <circle cx="53" cy="80" r="3.2" fill="#472412" />
            <circle cx="67" cy="81" r="2.3" fill="#472412" />
            {/* Crumb dots */}
            <circle cx="59" cy="68" r="1.4" fill="#9E6230" opacity="0.55" />
            <circle cx="42" cy="74" r="1.3" fill="#9E6230" opacity="0.55" />
            <circle cx="80" cy="62" r="1.2" fill="#9E6230" opacity="0.55" />
          </g>
        );
      case 'san-sebastian':
        return (
          <g>
            <ellipse cx="60" cy="96" rx="40" ry="6" fill="#000" opacity="0.07" />
            {/* Parchment base */}
            <path d="M22 86 L98 86 L94 94 L26 94 Z" fill="#F2E7D5" stroke="#DCCBB3" strokeWidth="1" />
            {/* Cheesecake wedge body */}
            <path d="M25 60 L95 48 L95 86 L25 88 Z" fill="#FCEEC7" stroke="#DFC793" strokeWidth="1.4" />
            {/* Caramelized dark burnt Basque top */}
            <path d="M24 60 C27 42, 65 34, 95 46 C94 53, 55 62, 24 60 Z" fill="#5A2811" />
            {/* Golden burnt highlight */}
            <path d="M35 51 C52 43, 73 42, 85 48 C71 53, 49 55, 35 51 Z" fill="#8C481E" opacity="0.72" />
            {/* Glossy burnt rim */}
            <path d="M25 60 C48 62, 74 56, 95 48" stroke="#A65E2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Soft side curve line */}
            <path d="M39 74 Q58 70, 82 72" stroke="#EED9A4" strokeWidth="2" fill="none" opacity="0.8" />
          </g>
        );
      case 'ny-cheesecake':
        return (
          <g>
            <ellipse cx="60" cy="96" rx="40" ry="6" fill="#000" opacity="0.07" />
            {/* Biscuit crust */}
            <path d="M24 78 L96 72 L96 84 L24 89 Z" fill="#B87A3E" stroke="#8F5926" strokeWidth="1.2" />
            {/* Cream filling */}
            <path d="M24 55 L96 47 L96 72 L24 78 Z" fill="#FFF9EA" stroke="#E3D3B3" strokeWidth="1.3" />
            {/* Wedge top */}
            <path d="M24 55 L64 38 L96 47 L24 55 Z" fill="#FFFDF5" stroke="#E3D3B3" strokeWidth="1.2" />
            {/* Golden lemon zest curl */}
            <path d="M54 44 C59 38, 66 43, 61 48 C56 51, 52 47, 57 45" stroke="#D9A31E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            {/* Little lemon wedge accent */}
            <circle cx="71" cy="46" r="1.4" fill="#E6B835" />
            <circle cx="48" cy="48" r="1.2" fill="#E6B835" />
          </g>
        );
      case 'tres-leches':
        return (
          <g>
            <ellipse cx="60" cy="98" rx="42" ry="6" fill="#000" opacity="0.07" />
            {/* Pool of sweet milk soak */}
            <ellipse cx="60" cy="90" rx="41" ry="8" fill="#FFF8E8" stroke="#E5D5B6" strokeWidth="1.4" />
            {/* Sponge cake block */}
            <path d="M28 54 L92 54 L92 86 L28 86 Z" fill="#F2D094" stroke="#CCA05E" strokeWidth="1.4" />
            {/* Milky soaked bottom gradient */}
            <path d="M29 73 L91 73 L91 85 L29 85 Z" fill="#FBF0D6" opacity="0.72" />
            {/* Sponge air holes */}
            <circle cx="40" cy="65" r="2" fill="#CFA15D" opacity="0.55" />
            <circle cx="56" cy="70" r="1.6" fill="#CFA15D" opacity="0.5" />
            <circle cx="76" cy="63" r="2.2" fill="#CFA15D" opacity="0.55" />
            <circle cx="67" cy="77" r="1.5" fill="#CFA15D" opacity="0.45" />
            {/* Whipped cream top */}
            <path d="M24 56 C24 44, 38 42, 42 46 C46 39, 72 39, 78 46 C82 42, 96 44, 96 56 Z" fill="#FFFDF9" stroke="#E3D7C8" strokeWidth="1.4" />
            {/* Cardamom & pistachio/cinnamon dust */}
            <circle cx="53" cy="46" r="1.6" fill="#7D8C50" />
            <circle cx="63" cy="44" r="1.7" fill="#A65E2A" />
            <circle cx="70" cy="48" r="1.4" fill="#7D8C50" />
            <circle cx="46" cy="49" r="1.4" fill="#A65E2A" />
          </g>
        );

      // Sandwiches
      case 'mushroom-melt':
        return (
          <g>
            <ellipse cx="60" cy="96" rx="42" ry="6" fill="#000" opacity="0.06" />
            {/* Bottom toasted loaf */}
            <rect x="20" y="72" width="80" height="17" rx="8" fill="#C98A4B" stroke="#8C5422" strokeWidth="1.5" />
            {/* Roasted mushrooms */}
            <ellipse cx="38" cy="67" rx="9" ry="5" fill="#7D543C" />
            <ellipse cx="60" cy="66" rx="10" ry="5.5" fill="#68412C" />
            <ellipse cx="81" cy="67" rx="9" ry="5" fill="#7D543C" />
            {/* Caramelized onion ribbons */}
            <path d="M28 65 Q45 73, 60 64 T92 67" stroke="#A65D2E" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            {/* Fresh lettuce */}
            <path d="M20 62 Q28 56, 36 62 T52 62 T68 62 T84 62 T100 62" stroke="#629947" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            {/* Oozing melted mozzarella */}
            <path d="M24 55 L96 55 L92 64 L80 60 L68 69 L56 60 L43 67 L32 60 L24 62 Z" fill="#FFF3B8" stroke="#E0B63F" strokeWidth="1" />
            {/* Top crusty garlic loaf */}
            <path d="M20 55 C20 34, 100 34, 100 55 Z" fill="#D49553" stroke="#8C5422" strokeWidth="1.6" />
            <path d="M40 42 L48 47 M58 40 L66 46 M75 42 L82 47" stroke="#F4D3A1" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      case 'duke-chicken':
        return (
          <g>
            <ellipse cx="60" cy="96" rx="42" ry="6" fill="#000" opacity="0.06" />
            {/* Bottom loaf */}
            <rect x="20" y="72" width="80" height="17" rx="8" fill="#C78846" stroke="#8F5720" strokeWidth="1.5" />
            {/* Chicken fillet layer */}
            <rect x="24" y="61" width="72" height="12" rx="5" fill="#B56534" />
            <path d="M32 65 L40 65 M55 66 L66 66 M78 65 L86 65" stroke="#D9915B" strokeWidth="2" strokeLinecap="round" />
            {/* Double cheese (cheddar + mozzarella) */}
            <path d="M24 56 L96 56 L92 64 L78 59 L64 68 L48 59 L34 65 L24 61 Z" fill="#F5B82E" stroke="#C98A14" strokeWidth="0.9" />
            <path d="M30 56 L86 56 L82 61 L64 64 L44 61 Z" fill="#FFF7DA" opacity="0.88" />
            {/* Top loaf */}
            <path d="M20 55 C20 33, 100 33, 100 55 Z" fill="#D99A57" stroke="#8F5720" strokeWidth="1.6" />
            <path d="M38 43 L46 48 M56 40 L64 46 M74 42 L82 48" stroke="#8F5720" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          </g>
        );
      case 'sugar-daddy':
        return (
          <g>
            <ellipse cx="60" cy="96" rx="38" ry="6" fill="#000" opacity="0.06" />
            {/* Back triangle toast */}
            <path d="M22 86 L62 32 L96 86 Z" fill="#C98E4D" stroke="#8E5822" strokeWidth="1.6" strokeLinejoin="round" />
            {/* Front triangle toast */}
            <path d="M28 89 L64 40 L94 89 Z" fill="#E3B16E" stroke="#8E5822" strokeWidth="1.6" strokeLinejoin="round" />
            {/* Gooey cheddar + mozzarella inside */}
            <path d="M36 86 L64 48 L88 86 Z" fill="#F5B82E" opacity="0.45" />
            <path d="M30 89 L92 89 L92 82 L64 78 L34 83 Z" fill="#FFF3B8" stroke="#E0A526" strokeWidth="1" />
            {/* Toasted walnut halves */}
            <ellipse cx="52" cy="70" rx="6" ry="4.5" fill="#7D4927" />
            <path d="M48 70 Q52 67, 56 70" stroke="#B37A4D" strokeWidth="1.2" fill="none" />
            <ellipse cx="70" cy="73" rx="5.5" ry="4.2" fill="#7D4927" />
            <path d="M66 73 Q70 70, 74 73" stroke="#B37A4D" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 'pbjc':
        return (
          <g>
            <ellipse cx="60" cy="95" rx="38" ry="6" fill="#000" opacity="0.06" />
            {/* Bottom slice */}
            <rect x="24" y="72" width="72" height="14" rx="5" fill="#E4B87C" stroke="#A67237" strokeWidth="1.5" />
            {/* Cheddar slice */}
            <rect x="22" y="65" width="76" height="8" rx="2.5" fill="#F5B82E" stroke="#C98A14" strokeWidth="1" />
            {/* Berry jelly layer */}
            <path d="M24 58 L96 58 L96 65 L80 67 L68 64 L52 68 L36 64 L24 65 Z" fill="#9E2A5E" />
            {/* Creamy peanut butter layer */}
            <rect x="24" y="51" width="72" height="8" rx="2" fill="#C9833C" />
            {/* Top slice */}
            <path d="M24 51 C24 34, 96 34, 96 51 Z" fill="#EBC48A" stroke="#A67237" strokeWidth="1.5" />
            <circle cx="48" cy="43" r="1.4" fill="#B88246" opacity="0.5" />
            <circle cx="67" cy="41" r="1.5" fill="#B88246" opacity="0.5" />
            <circle cx="78" cy="46" r="1.2" fill="#B88246" opacity="0.5" />
          </g>
        );

      // Burger
      case 'beetroot-burger':
        return (
          <g>
            <ellipse cx="60" cy="98" rx="40" ry="6" fill="#000" opacity="0.07" />
            {/* Bottom bun */}
            <path d="M24 81 L96 81 C96 90, 88 93, 80 93 L40 93 C32 93, 24 90, 24 81 Z" fill="#D99B58" stroke="#965D24" strokeWidth="1.6" />
            {/* Vibrant beetroot-mushroom patty */}
            <rect x="21" y="67" width="78" height="15" rx="7" fill="#8C2342" stroke="#5E142A" strokeWidth="1.4" />
            {/* Texture specks (oats/mushroom) */}
            <circle cx="38" cy="74" r="1.7" fill="#D68EA0" opacity="0.6" />
            <circle cx="58" cy="76" r="1.8" fill="#4A1120" opacity="0.65" />
            <circle cx="76" cy="73" r="1.7" fill="#D68EA0" opacity="0.6" />
            {/* Mustard drizzle */}
            <path d="M26 67 Q40 62, 54 67 T82 67 T94 66" stroke="#E0AC1E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            {/* Melted cheese slice */}
            <path d="M25 60 L95 60 L90 67 L70 63 L55 72 L40 63 L25 65 Z" fill="#F9C73D" stroke="#C99212" strokeWidth="0.9" />
            {/* Crisp green lettuce */}
            <path d="M20 57 Q28 52, 36 57 T52 57 T68 57 T84 57 T100 57" stroke="#5B9440" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            {/* Top sesame bun */}
            <path d="M24 54 C24 30, 96 30, 96 54 Z" fill="#E0A360" stroke="#965D24" strokeWidth="1.6" />
            {/* Sesame seeds */}
            <g fill="#FFF5DF">
              <ellipse cx="43" cy="40" rx="2.6" ry="1.4" transform="rotate(-22 43 40)" />
              <ellipse cx="59" cy="36" rx="2.6" ry="1.4" transform="rotate(10 59 36)" />
              <ellipse cx="75" cy="41" rx="2.6" ry="1.4" transform="rotate(24 75 41)" />
              <ellipse cx="52" cy="46" rx="2.5" ry="1.3" transform="rotate(-8 52 46)" />
              <ellipse cx="69" cy="47" rx="2.5" ry="1.3" transform="rotate(16 69 47)" />
            </g>
          </g>
        );
      default:
        return <HotCup />;
    }
  };

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {renderArt()}
    </svg>
  );
}
