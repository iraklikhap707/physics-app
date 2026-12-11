'use client';

import { useEffect, useState } from "react";
import Link from "next/link";

const topics = [
  {
    id: "mechanics", label: "Mechanics", eyebrow: "01 / MOTION & FORCES",
    title: "Mechanics — the science of motion",
    intro: "Mechanics is the branch of physics that studies the motion of bodies and the forces that cause, change or maintain that motion. It is commonly divided into kinematics, dynamics and statics. The ideas below form a foundation for describing everyday motion and the movement of planets.",
    sections: [
      {
        heading: "Kinematics",
        body: "Kinematics describes motion without considering the forces responsible for it. The main quantities are position, displacement, distance, speed, velocity and acceleration. Displacement is the change in position; velocity describes how quickly displacement changes; acceleration describes how quickly velocity changes.",
        formula: "v = Δx / Δt     |     a = Δv / Δt",
        variables: "v — average velocity (m/s); Δx — displacement (m); Δt — time interval (s); a — acceleration (m/s²); Δv — change in velocity (m/s).",
        extra: "For motion with constant acceleration: v = v₀ + at; x = x₀ + v₀t + ½at²; v² = v₀² + 2a(x − x₀)."
      },
      {
        heading: "Uniform and accelerated motion",
        body: "In uniform straight-line motion, velocity is constant and acceleration is zero. In uniformly accelerated motion, acceleration remains constant, so velocity changes by equal amounts in equal time intervals. Free fall near Earth's surface is approximately uniformly accelerated when air resistance is negligible.",
        formula: "x = x₀ + vt     |     v = v₀ + at",
        variables: "x — final position (m); x₀ — initial position (m); v₀ — initial velocity (m/s); t — time (s); a — constant acceleration (m/s²).",
        extra: "Near Earth's surface, the magnitude of gravitational acceleration is approximately g = 9.81 m/s²."
      },
      {
        heading: "Newton's laws of motion",
        body: "Newton's first law (inertia): an object remains at rest or moves with constant velocity unless acted on by a non-zero net external force. The second law relates net force to acceleration. The third law states that interacting bodies exert equal and opposite forces on each other; these forces act on different bodies.",
        formula: "ΣF = ma",
        variables: "ΣF — net force (newton, N); m — mass (kg); a — acceleration (m/s²).",
        extra: "Weight is the gravitational force on a body: Fg = mg. Friction acts parallel to surfaces and opposes relative motion or its tendency."
      },
      {
        heading: "Forces and equilibrium",
        body: "A force is an interaction that can change an object's motion or shape. Common forces include gravity, normal force, tension, friction and spring force. A body is in translational equilibrium when the vector sum of all forces acting on it is zero.",
        formula: "ΣF = 0     |     Fspring = −kx",
        variables: "ΣF — vector sum of forces; k — spring constant (N/m); x — displacement from equilibrium (m).",
        extra: "Hooke's law applies to an ideal spring within its elastic limit. The negative sign indicates that the spring force points toward equilibrium."
      },
      {
        heading: "Work, energy and power",
        body: "Work is the energy transferred when a force causes displacement. Kinetic energy is energy of motion; gravitational potential energy is associated with height in a gravitational field. Power measures how quickly work is done or energy is transferred.",
        formula: "W = Fd cos θ     |     Ek = ½mv²     |     P = W/t",
        variables: "W — work (J); F — force (N); d — displacement (m); θ — angle between force and displacement; Ek — kinetic energy (J); P — power (W).",
        extra: "Near Earth's surface, gravitational potential energy is Ep = mgh. If only conservative forces act, mechanical energy is conserved: Ek + Ep = constant."
      },
      {
        heading: "Momentum and collisions",
        body: "Linear momentum is the product of mass and velocity. In an isolated system, total momentum remains constant. In collisions, momentum is conserved; kinetic energy is also conserved in an ideal elastic collision, but not generally in an inelastic collision.",
        formula: "p = mv     |     Σpbefore = Σpafter",
        variables: "p — momentum (kg·m/s); m — mass (kg); v — velocity (m/s).",
        extra: "Impulse equals the change in momentum: J = FΔt = Δp for a constant net force."
      },
      {
        heading: "Circular motion and gravitation",
        body: "An object moving in a circle has centripetal acceleration directed toward the center, even if its speed is constant. Gravity is an attractive interaction between masses and provides the centripetal force that keeps planets and satellites in orbit.",
        formula: "ac = v²/r     |     Fg = Gm₁m₂/r²",
        variables: "ac — centripetal acceleration (m/s²); r — radius (m); G — gravitational constant; m₁, m₂ — masses (kg).",
        extra: "For circular motion, the required centripetal force is Fc = mv²/r. The force is not a new type of force; it is the net inward force."
      }
    ]
  },
  {
    id: "optics", label: "Optics", eyebrow: "02 / LIGHT & VISION",
    title: "Optics — the behavior of light",
    intro: "Optics studies the nature and behavior of light and its interaction with matter. Geometrical optics describes light using rays, while wave optics explains effects such as interference and diffraction.",
    sections: [
      { heading: "Light and its propagation", body: "In a uniform transparent medium, light travels in straight lines. Light can be described as an electromagnetic wave and, in many interactions, as packets of energy called photons.", formula: "c = λf", variables: "c — speed of light in vacuum (m/s); λ — wavelength (m); f — frequency (Hz).", extra: "In vacuum, c is approximately 3.00 × 10⁸ m/s. In a material, light travels more slowly." },
      { heading: "Reflection of light", body: "Reflection occurs when light strikes a boundary and returns to the original medium. The incident ray, reflected ray and normal lie in the same plane. The angle is measured from the normal, not from the surface.", formula: "θᵢ = θᵣ", variables: "θᵢ — angle of incidence; θᵣ — angle of reflection.", extra: "A plane mirror forms a virtual, upright image of the same size as the object, at the same distance behind the mirror as the object is in front." },
      { heading: "Refraction and refractive index", body: "Refraction is the change in direction of light as it passes from one medium to another because its speed changes. The frequency remains the same at the boundary, while wavelength changes.", formula: "n = c/v     |     n₁ sin θ₁ = n₂ sin θ₂", variables: "n — refractive index; c — speed of light in vacuum; v — speed in the medium; θ₁, θ₂ — angles measured from the normal.", extra: "When light travels from a higher refractive index to a lower one, total internal reflection can occur if the incidence angle exceeds the critical angle." },
      { heading: "Spherical mirrors", body: "Concave mirrors can form real or virtual images depending on object position. Convex mirrors produce virtual, upright and reduced images. The principal axis passes through the mirror's center of curvature and vertex.", formula: "1/f = 1/dₒ + 1/dᵢ", variables: "f — focal length; dₒ — object distance; dᵢ — image distance.", extra: "Magnification is m = −dᵢ/dₒ. Sign conventions determine whether an image is real or virtual and upright or inverted." },
      { heading: "Lenses and image formation", body: "A converging lens brings parallel rays toward a focal point; a diverging lens spreads them apart. The image position depends on focal length and object distance.", formula: "1/f = 1/dₒ + 1/dᵢ     |     m = −dᵢ/dₒ", variables: "f — focal length; dₒ — object distance; dᵢ — image distance; m — lateral magnification.", extra: "The lens power is measured in diopters: P = 1/f, where f is measured in metres." },
      { heading: "Wave optics: interference and diffraction", body: "Interference is the combination of waves. Constructive interference occurs when waves reinforce each other; destructive interference occurs when they cancel. Diffraction is the spreading of waves around obstacles or through openings.", formula: "Constructive: Δr = mλ", variables: "Δr — path difference; m — integer order; λ — wavelength.", extra: "Diffraction is especially noticeable when an opening or obstacle is comparable in size to the wavelength." }
    ]
  },
  {
    id: "thermodynamics", label: "Thermodynamics", eyebrow: "03 / HEAT & ENERGY",
    title: "Thermodynamics — heat and energy",
    intro: "Thermodynamics investigates heat, temperature, work and internal energy. Its laws describe energy transfer and the direction of natural processes, from heating water to the operation of engines.",
    sections: [
      { heading: "Temperature and thermal equilibrium", body: "Temperature characterizes the thermal state of a system. When two systems in thermal contact reach the same temperature, they are in thermal equilibrium. Temperature is measured in kelvin in the SI system.", formula: "T(K) = t(°C) + 273.15", variables: "T — absolute temperature (K); t — Celsius temperature (°C).", extra: "The zeroth law of thermodynamics establishes the concept of temperature through thermal equilibrium." },
      { heading: "Heat and specific heat capacity", body: "Heat is energy transferred because of a temperature difference. The amount of energy needed to change a substance's temperature depends on its mass and specific heat capacity.", formula: "Q = mcΔT", variables: "Q — heat transferred (J); m — mass (kg); c — specific heat capacity (J/(kg·K)); ΔT — temperature change (K).", extra: "During a change of state, energy can be absorbed or released without changing temperature: Q = mL, where L is specific latent heat." },
      { heading: "Thermal expansion", body: "Most materials expand when heated and contract when cooled. For small temperature changes, the change in length is approximately proportional to the original length and temperature change.", formula: "ΔL = αL₀ΔT", variables: "ΔL — change in length (m); α — linear expansion coefficient (K⁻¹); L₀ — original length (m).", extra: "Expansion must be considered in bridges, railway tracks, pipes and other structures exposed to temperature changes." },
      { heading: "The first law of thermodynamics", body: "The first law expresses conservation of energy for a thermodynamic system. Internal energy changes when heat enters or leaves the system and when work is done.", formula: "ΔU = Q − W", variables: "ΔU — change in internal energy (J); Q — heat added to the system (J); W — work done by the system (J).", extra: "The sign convention used here takes heat entering the system and work done by the system as positive." },
      { heading: "Gas laws and the ideal gas equation", body: "An ideal gas is a simplified model whose particles have negligible volume and no intermolecular forces except during collisions. Its state is described by pressure, volume, amount of substance and temperature.", formula: "pV = nRT", variables: "p — pressure (Pa); V — volume (m³); n — amount (mol); R — universal gas constant; T — temperature (K).", extra: "At constant temperature, pV is constant (Boyle's law). At constant pressure, V/T is constant (Charles's law)." },
      { heading: "The second law and entropy", body: "The second law determines the direction of spontaneous processes. Heat naturally flows from hotter objects to colder ones, and no heat engine can convert all absorbed heat into useful work in a cycle.", formula: "ΔS ≥ 0  (isolated system)", variables: "ΔS — change in entropy (J/K).", extra: "Entropy is a measure related to the number of microscopic arrangements compatible with a system's macroscopic state." },
      { heading: "Heat engines and efficiency", body: "A heat engine absorbs energy from a hot reservoir, converts part of it into work and releases the remaining energy to a colder reservoir. Efficiency measures the fraction of absorbed heat converted into work.", formula: "η = W/QH = 1 − QC/QH", variables: "η — efficiency; W — useful work; QH — heat absorbed from the hot reservoir; QC — heat released to the cold reservoir.", extra: "For an ideal reversible engine operating between temperatures TH and TC, the maximum efficiency is ηmax = 1 − TC/TH, with temperatures in kelvin." }
    ]
  },
  {
    id: "electricity", label: "Electricity & magnetism", eyebrow: "04 / CHARGES & FIELDS",
    title: "Electricity and magnetism",
    intro: "Electromagnetism studies electric charges, electric and magnetic fields, currents and electromagnetic induction. It is the basis of electrical circuits, motors, generators and electromagnetic communication.",
    sections: [
      { heading: "Electric charge and Coulomb's law", body: "Electric charge is a property of matter. Like charges repel and unlike charges attract. The force between two stationary point charges acts along the line joining them.", formula: "F = k|q₁q₂|/r²", variables: "F — electric force (N); q₁, q₂ — charges (C); r — separation (m); k — Coulomb constant.", extra: "Charge is conserved: the total electric charge of an isolated system remains constant." },
      { heading: "Electric field and potential", body: "An electric field describes the force per unit positive test charge. Electric potential describes electric potential energy per unit charge. A positive charge naturally accelerates in the direction of decreasing electric potential.", formula: "E = F/q     |     V = Ep/q", variables: "E — electric field strength (N/C); F — force (N); q — test charge (C); V — electric potential (V); Ep — potential energy (J).", extra: "For a uniform field, the magnitude of the potential difference is related to field strength by ΔV = Ed when displacement is along the field." },
      { heading: "Current, voltage and resistance", body: "Electric current is the rate at which charge passes a cross-section. Voltage is energy transferred per unit charge. Resistance describes how strongly a component opposes current.", formula: "I = Δq/Δt     |     V = IR", variables: "I — current (A); Δq — charge (C); Δt — time (s); V — voltage (V); R — resistance (Ω).", extra: "Ohm's law applies to ohmic conductors when physical conditions such as temperature remain constant." },
      { heading: "Electrical power and circuit energy", body: "Electrical power is the rate at which electrical energy is transferred. In a resistor, electrical energy is commonly converted into thermal energy.", formula: "P = VI = I²R = V²/R", variables: "P — power (W); V — voltage (V); I — current (A); R — resistance (Ω).", extra: "The electrical energy transferred over time t at constant power is E = Pt." },
      { heading: "Series and parallel circuits", body: "In a series circuit, the same current flows through every component and the potential differences add. In a parallel circuit, each branch has the same potential difference and the branch currents add.", formula: "Series: Req = R₁ + R₂     |     Parallel: 1/Req = Σ(1/Rᵢ)", variables: "Req — equivalent resistance (Ω); Rᵢ — resistance of each component (Ω).", extra: "For parallel branches, the equivalent resistance is smaller than the smallest individual branch resistance." },
      { heading: "Magnetic fields and forces", body: "A magnetic field is produced by magnets and moving electric charges. A moving charge in a magnetic field can experience a force perpendicular to both its velocity and the field.", formula: "F = qvB sin θ     |     F = BIL sin θ", variables: "q — charge (C); v — speed (m/s); B — magnetic flux density (T); I — current (A); L — wire length in field (m); θ — relevant angle.", extra: "The magnetic force on a stationary charge is zero. The direction of force depends on the sign of the charge or the direction of conventional current." },
      { heading: "Electromagnetic induction", body: "A changing magnetic flux through a circuit induces an electromotive force. This effect is used in generators, transformers and many sensors.", formula: "ε = −N ΔΦB/Δt", variables: "ε — induced electromotive force (V); N — number of turns; ΔΦB — change in magnetic flux (Wb); Δt — time interval (s).", extra: "The minus sign expresses Lenz's law: the induced effect opposes the change in magnetic flux that produces it." },
      { heading: "Electromagnetic waves", body: "Changing electric and magnetic fields can propagate through space as electromagnetic waves. These waves carry energy and travel at the speed of light in vacuum.", formula: "c = λf", variables: "c — speed of light (m/s); λ — wavelength (m); f — frequency (Hz).", extra: "Radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays are all parts of the electromagnetic spectrum." }
    ]
  }
];


const ka = {
  brand: "ფიზიკა / თეორია",
  nav: ["მთავარი", "ფიზიკოსები", "ჩვენ შესახებ", "კითხვები"],
  dark: "მუქი", light: "ნათელი", explore: "თეორიის შესწავლა",
  heroEyebrow: "სამყარო — ახსნილი",
  heroTitle: <>აღმოაჩინე<br/><span>ბუნების ენა.</span></>,
  heroDescription: "შეისწავლე იდეები და კანონები, რომლებიც ჩვენს სამყაროს მართავს — პლანეტების მოძრაობიდან სინათლისა და ენერგიის ქცევამდე.",
  knowledge: "ცოდნის ბაზა", exploreTitle: "შეისწავლე ფიზიკის საფუძვლები",
  exploreSub: "ოთხი მიმართულება. ერთი ფიზიკური სამყარო.",
  fig: "სურ. 001", art: "მოძრაობის წესრიგი",
  footer: "ცნობისმოყვარეობა გაგების დასაწყისია.",
  placeholder: "ეს განყოფილება მომავალში შეივსება.", back: "მთავარზე დაბრუნება",
  topics: {
    mechanics: {
      label: "მექანიკა", eyebrow: "01 / მოძრაობა და ძალები", title: "მექანიკა — მოძრაობის მეცნიერება",
      intro: "მექანიკა ფიზიკის დარგია, რომელიც სხეულების მოძრაობასა და იმ ძალებს შეისწავლის, რომლებიც ამ მოძრაობას იწვევს, ცვლის ან ინარჩუნებს. იგი მოიცავს კინემატიკას, დინამიკასა და სტატიკას. ეს ცნებები ყოველდღიური მოძრაობისა და პლანეტების მოძრაობის აღწერის საფუძველია.",
      sections: [
        ["კინემატიკა", "კინემატიკა მოძრაობას აღწერს ისე, რომ არ განიხილავს მის გამომწვევ ძალებს. ძირითადი სიდიდეებია მდებარეობა, გადაადგილება, სიჩქარე და აჩქარება. გადაადგილება მდებარეობის ცვლილებაა; სიჩქარე გვიჩვენებს გადაადგილების ცვლილების სისწრაფეს, აჩქარება კი — სიჩქარის ცვლილებას.", "v = Δx / Δt     |     a = Δv / Δt", "v — საშუალო სიჩქარე (მ/წმ); Δx — გადაადგილება (მ); Δt — დროის შუალედი (წმ); a — აჩქარება (მ/წმ²); Δv — სიჩქარის ცვლილება (მ/წმ).", "მუდმივი აჩქარებისას: v = v₀ + at; x = x₀ + v₀t + ½at²; v² = v₀² + 2a(x − x₀)."],
        ["თანაბარი და თანაბარაჩქარებული მოძრაობა", "თანაბარი წრფივი მოძრაობისას სიჩქარე მუდმივია, ხოლო აჩქარება ნულის ტოლია. თანაბარაჩქარებული მოძრაობისას აჩქარება მუდმივია და სიჩქარე დროის თანაბარ შუალედებში თანაბარი სიდიდით იცვლება. ჰაერის წინააღმდეგობის უგულებელყოფისას თავისუფალი ვარდნა დაახლოებით თანაბარაჩქარებული მოძრაობაა.", "x = x₀ + vt     |     v = v₀ + at", "x — საბოლოო მდებარეობა (მ); x₀ — საწყისი მდებარეობა (მ); v₀ — საწყისი სიჩქარე (მ/წმ); t — დრო (წმ); a — აჩქარება (მ/წმ²).", "დედამიწის ზედაპირთან ახლოს თავისუფალი ვარდნის აჩქარების მოდულია დაახლოებით g = 9.81 მ/წმ²."],
        ["ნიუტონის მოძრაობის კანონები", "ნიუტონის პირველი კანონი (ინერციის კანონი): სხეული უძრავია ან მოძრაობს მუდმივი სიჩქარით, თუ მასზე მოქმედი გარე ძალების ტოლქმედი ნულისგან განსხვავებული არ არის. მეორე კანონი ტოლქმედ ძალას აჩქარებას უკავშირებს. მესამე კანონის მიხედვით, ურთიერთქმედი სხეულები ერთმანეთზე მოქმედებენ ტოლი მოდულისა და საპირისპირო მიმართულების ძალებით; ეს ძალები სხვადასხვა სხეულზე მოქმედებს.", "ΣF = ma", "ΣF — ძალების ტოლქმედი (ნ); m — მასა (კგ); a — აჩქარება (მ/წმ²).", "სიმძიმის ძალაა Fg = mg. ხახუნის ძალა ზედაპირის გასწვრივ მოქმედებს და ფარდობით მოძრაობას ან მის ტენდენციას ეწინააღმდეგება."],
        ["ძალები და წონასწორობა", "ძალა ურთიერთქმედებაა, რომელსაც შეუძლია შეცვალოს სხეულის მოძრაობა ან ფორმა. გავრცელებული ძალებია სიმძიმის, საყრდენის რეაქციის, დაჭიმულობის, ხახუნისა და ზამბარის ძალები. სხეული გადატანით წონასწორობაშია, როდესაც მასზე მოქმედი ყველა ძალის ვექტორული ჯამი ნულია.", "ΣF = 0     |     Fზამბარა = −kx", "ΣF — ძალების ვექტორული ჯამი; k — ზამბარის სიხისტე (ნ/მ); x — წონასწორობიდან გადახრა (მ).", "ჰუკის კანონი იდეალური ზამბარისთვის მოქმედებს დრეკადობის ზღვრამდე. მინუსი მიუთითებს, რომ ზამბარის ძალა წონასწორობისკენაა მიმართული."],
        ["მუშაობა, ენერგია და სიმძლავრე", "მუშაობა ენერგიის გადაცემაა, რომელიც ძალის მიერ გადაადგილების გამოწვევისას სრულდება. კინეტიკური ენერგია მოძრაობის ენერგიაა, ხოლო პოტენციური ენერგია სხეულის მდებარეობასთანაა დაკავშირებული. სიმძლავრე გვიჩვენებს, რა სისწრაფით სრულდება მუშაობა ან გადაიცემა ენერგია.", "A = Fd cos θ     |     Eₖ = ½mv²     |     P = A/t", "A — მუშაობა (ჯ); F — ძალა (ნ); d — გადაადგილება (მ); θ — კუთხე ძალასა და გადაადგილებას შორის; Eₖ — კინეტიკური ენერგია (ჯ); P — სიმძლავრე (ვტ).", "დედამიწის ზედაპირთან ახლოს სიმძიმის პოტენციური ენერგიაა Eₚ = mgh. მხოლოდ კონსერვატიული ძალების მოქმედებისას სრული მექანიკური ენერგია მუდმივია: Eₖ + Eₚ = const."],
        ["იმპულსი და შეჯახებები", "წრფივი იმპულსი მასისა და სიჩქარის ნამრავლია. იზოლირებულ სისტემაში სრული იმპულსი მუდმივი რჩება. შეჯახებისას იმპულსი ყოველთვის შენახულია; დრეკადი შეჯახებისას კინეტიკური ენერგიაც ინახება, არადრეკადი შეჯახებისას კი — ზოგადად არა.", "p = mv     |     Σpსაწყისი = Σpსაბოლოო", "p — იმპულსი (კგ·მ/წმ); m — მასა (კგ); v — სიჩქარე (მ/წმ).", "იმპულსი ძალის მოქმედების შედეგად იმპულსის ცვლილების ტოლია: J = FΔt = Δp, როდესაც ძალა მუდმივია."],
        ["წრიული მოძრაობა და გრავიტაცია", "წრეწირზე მოძრავ სხეულს ცენტრისკენ მიმართული ცენტრისკენული აჩქარება აქვს, მაშინაც კი, თუ მისი სიჩქარის მოდული მუდმივია. გრავიტაცია მასებს შორის მიზიდულობის ძალაა და პლანეტებისა და თანამგზავრების ორბიტულ მოძრაობას უზრუნველყოფს.", "aც = v²/r     |     Fგ = Gm₁m₂/r²", "aც — ცენტრისკენული აჩქარება (მ/წმ²); r — რადიუსი (მ); G — გრავიტაციული მუდმივა; m₁, m₂ — მასები (კგ).", "წრიული მოძრაობისთვის საჭირო ცენტრისკენული ძალაა Fც = mv²/r. ეს ახალი ტიპის ძალა არ არის — იგი ცენტრისკენ მიმართული ტოლქმედი ძალაა."]
      ]
    },
    optics: {
      label: "ოპტიკა", eyebrow: "02 / სინათლე და მხედველობა", title: "ოპტიკა — სინათლის ქცევა",
      intro: "ოპტიკა შეისწავლის სინათლის ბუნებას, გავრცელებასა და ნივთიერებასთან ურთიერთქმედებას. გეომეტრიული ოპტიკა სინათლეს სხივებით აღწერს, ხოლო ტალღური ოპტიკა ხსნის ისეთ მოვლენებს, როგორიცაა ინტერფერენცია და დიფრაქცია.",
      sections: [
        ["სინათლე და მისი გავრცელება", "ერთგვაროვან გამჭვირვალე გარემოში სინათლე სწორხაზოვნად ვრცელდება. სინათლე შეიძლება აღვწეროთ როგორც ელექტრომაგნიტური ტალღა, ხოლო ზოგიერთ პროცესში — როგორც ენერგიის კვანტები, ფოტონები.", "c = λf", "c — სინათლის სიჩქარე ვაკუუმში (მ/წმ); λ — ტალღის სიგრძე (მ); f — სიხშირე (ჰც).", "ვაკუუმში სინათლის სიჩქარე დაახლოებით 3.00 × 10⁸ მ/წმ-ია. ნივთიერებაში სინათლე უფრო ნელა ვრცელდება."],
        ["სინათლის არეკვლა", "არეკვლა ხდება მაშინ, როდესაც სინათლე ზედაპირს ეცემა და საწყის გარემოში ბრუნდება. დაცემული სხივი, არეკლილი სხივი და ზედაპირის მართობი ერთ სიბრტყეში მდებარეობს. კუთხეები იზომება მართობის მიმართ და არა ზედაპირის მიმართ.", "θდ = θა", "θდ — დაცემის კუთხე; θა — არეკვლის კუთხე.", "ბრტყელი სარკე წარმოქმნის წარმოსახვით, სწორ გამოსახულებას, რომლის ზომა საგნის ზომის ტოლია."],
        ["სინათლის გარდატეხა", "გარდატეხა სინათლის მიმართულების ცვლილებაა ერთი გარემოდან მეორეში გადასვლისას, რადგან სინათლის სიჩქარე იცვლება. საზღვარზე სიხშირე უცვლელი რჩება, ხოლო ტალღის სიგრძე იცვლება.", "n = c/v     |     n₁ sin θ₁ = n₂ sin θ₂", "n — გარდატეხის მაჩვენებელი; c — სინათლის სიჩქარე ვაკუუმში; v — სიჩქარე გარემოში; θ₁, θ₂ — კუთხეები მართობის მიმართ.", "უფრო დიდი გარდატეხის მაჩვენებლის მქონე გარემოდან უფრო მცირეში გადასვლისას შეიძლება სრული შინაგანი არეკვლა მოხდეს."],
        ["სფერული სარკეები", "ჩაზნექილ სარკეს შეუძლია წარმოქმნას ნამდვილი ან წარმოსახვითი გამოსახულება საგნის მდებარეობის მიხედვით. ამოზნექილი სარკე წარმოქმნის წარმოსახვით, სწორ და შემცირებულ გამოსახულებას.", "1/f = 1/dₒ + 1/dᵢ", "f — ფოკუსური მანძილი; dₒ — საგნამდე მანძილი; dᵢ — გამოსახულებამდე მანძილი.", "გადიდებაა m = −dᵢ/dₒ. ნიშნების წესი განსაზღვრავს გამოსახულების ნამდვილობასა და ორიენტაციას."],
        ["ლინზები და გამოსახულების მიღება", "შემკრები ლინზა პარალელურ სხივებს ფოკუსისკენ მიმართავს, გამბნევი კი მათ განშლის. გამოსახულების მდებარეობა დამოკიდებულია ფოკუსურ მანძილსა და საგნამდე მანძილზე.", "1/f = 1/dₒ + 1/dᵢ     |     m = −dᵢ/dₒ", "f — ფოკუსური მანძილი; dₒ — საგნამდე მანძილი; dᵢ — გამოსახულებამდე მანძილი; m — ხაზოვანი გადიდება.", "ლინზის ოპტიკური ძალა იზომება დიოპტრიებში: P = 1/f, სადაც f მეტრებშია მოცემული."],
        ["ტალღური ოპტიკა: ინტერფერენცია და დიფრაქცია", "ინტერფერენცია ტალღების თანხვედრის შედეგია. კონსტრუქციული ინტერფერენციისას ტალღები ერთმანეთს აძლიერებს, დესტრუქციულისას კი ასუსტებს. დიფრაქცია ტალღების დაბრკოლების გარშემო ან ხვრელში გავლისას გაშლაა.", "კონსტრუქციული: Δr = mλ", "Δr — სვლის სხვაობა; m — მთელი რიცხვი; λ — ტალღის სიგრძე.", "დიფრაქცია განსაკუთრებით შესამჩნევია, როდესაც ხვრელის ან დაბრკოლების ზომა ტალღის სიგრძის თანაზომადია."]
      ]
    },
    thermodynamics: {
      label: "თერმოდინამიკა", eyebrow: "03 / სითბო და ენერგია", title: "თერმოდინამიკა — სითბო და ენერგია",
      intro: "თერმოდინამიკა შეისწავლის სითბოს, ტემპერატურას, მუშაობასა და შინაგან ენერგიას. მისი კანონები აღწერს ენერგიის გადაცემასა და ბუნებრივი პროცესების მიმართულებას — წყლის გაცხელებიდან ძრავების მუშაობამდე.",
      sections: [
        ["ტემპერატურა და თერმული წონასწორობა", "ტემპერატურა ახასიათებს სისტემის თერმულ მდგომარეობას. როდესაც თერმულ კონტაქტში მყოფი ორი სისტემა ერთსა და იმავე ტემპერატურას მიაღწევს, ისინი თერმულ წონასწორობაშია. SI სისტემაში ტემპერატურა კელვინებით იზომება.", "T(K) = t(°C) + 273.15", "T — აბსოლუტური ტემპერატურა (K); t — ცელსიუსის ტემპერატურა (°C).", "თერმოდინამიკის ნულოვანი კანონი ტემპერატურის ცნებას თერმული წონასწორობის საშუალებით განსაზღვრავს."],
        ["სითბო და კუთრი სითბოტევადობა", "სითბო ენერგიაა, რომელიც ტემპერატურათა სხვაობის გამო გადაიცემა. ნივთიერების ტემპერატურის შესაცვლელად საჭირო ენერგია დამოკიდებულია მის მასასა და კუთრ სითბოტევადობაზე.", "Q = mcΔT", "Q — გადაცემული სითბო (ჯ); m — მასა (კგ); c — კუთრი სითბოტევადობა (ჯ/(კგ·K)); ΔT — ტემპერატურის ცვლილება (K).", "აგრეგატული მდგომარეობის ცვლილებისას ენერგია შეიძლება შეიწოვოს ან გამოიყოს ტემპერატურის ცვლილების გარეშე: Q = mL."],
        ["თბური გაფართოება", "მასალების უმეტესობა გაცხელებისას ფართოვდება, გაცივებისას კი იკუმშება. მცირე ტემპერატურული ცვლილებებისას სიგრძის ცვლილება საწყისი სიგრძისა და ტემპერატურის ცვლილების პროპორციულია.", "ΔL = αL₀ΔT", "ΔL — სიგრძის ცვლილება (მ); α — წრფივი გაფართოების კოეფიციენტი (K⁻¹); L₀ — საწყისი სიგრძე (მ).", "თბური გაფართოება გასათვალისწინებელია ხიდების, რკინიგზის ლიანდაგებისა და მილების დაპროექტებისას."],
        ["თერმოდინამიკის პირველი კანონი", "პირველი კანონი თერმოდინამიკური სისტემისთვის ენერგიის შენახვის კანონს გამოხატავს. შინაგანი ენერგია იცვლება სისტემისთვის სითბოს გადაცემისა და მასზე ან მის მიერ შესრულებული მუშაობის შედეგად.", "ΔU = Q − W", "ΔU — შინაგანი ენერგიის ცვლილება (ჯ); Q — სისტემისთვის გადაცემული სითბო (ჯ); W — სისტემის მიერ შესრულებული მუშაობა (ჯ).", "აქ გამოყენებულია ნიშანთა შეთანხმება, რომლის მიხედვითაც სისტემაში შესული სითბო და სისტემის მიერ შესრულებული მუშაობა დადებითია."],
        ["აირის კანონები და იდეალური აირის განტოლება", "იდეალური აირი გამარტივებული მოდელია, რომლის ნაწილაკებს უმნიშვნელო მოცულობა აქვთ და შეჯახებებს შორის არ ურთიერთქმედებენ. აირის მდგომარეობა წნევით, მოცულობით, ნივთიერების რაოდენობითა და ტემპერატურით განისაზღვრება.", "pV = nRT", "p — წნევა (პა); V — მოცულობა (მ³); n — ნივთიერების რაოდენობა (მოლი); R — უნივერსალური აირის მუდმივა; T — ტემპერატურა (K).", "მუდმივი ტემპერატურისას pV მუდმივია (ბოილ-მარიოტის კანონი). მუდმივი წნევისას V/T მუდმივია (შარლის კანონი)."],
        ["მეორე კანონი და ენტროპია", "მეორე კანონი განსაზღვრავს თვითნებური პროცესების მიმართულებას. სითბო ბუნებრივად ცხელი სხეულიდან ცივ სხეულზე გადადის და ციკლურ პროცესში სითბური ძრავა შთანთქმულ სითბოს მთლიანად სასარგებლო მუშაობად ვერ გარდაქმნის.", "ΔS ≥ 0  (იზოლირებული სისტემა)", "ΔS — ენტროპიის ცვლილება (ჯ/K).", "ენტროპია დაკავშირებულია სისტემის მაკროსკოპულ მდგომარეობასთან თავსებადი მიკროსკოპული განლაგებების რაოდენობასთან."],
        ["სითბური ძრავები და მარგი ქმედების კოეფიციენტი", "სითბური ძრავა ენერგიას ცხელი წყაროდან იღებს, მის ნაწილს მუშაობად გარდაქმნის, ხოლო დანარჩენს ცივ წყაროს გადასცემს. მქკ გვიჩვენებს, შთანთქმული სითბოს რა წილი გარდაიქმნა მუშაობად.", "η = W/QH = 1 − QC/QH", "η — მქკ; W — სასარგებლო მუშაობა; QH — ცხელი წყაროდან მიღებული სითბო; QC — ცივი წყაროსთვის გადაცემული სითბო.", "TH და TC ტემპერატურებს შორის მოქმედი იდეალური შექცევადი ძრავის მაქსიმალური მქკ არის ηmax = 1 − TC/TH; ტემპერატურები კელვინებში უნდა იყოს."]
      ]
    },
    electricity: {
      label: "ელექტრობა და მაგნეტიზმი", eyebrow: "04 / მუხტები და ველები", title: "ელექტრობა და მაგნეტიზმი",
      intro: "ელექტრომაგნეტიზმი შეისწავლის ელექტრულ მუხტებს, ელექტრულ და მაგნიტურ ველებს, დენსა და ელექტრომაგნიტურ ინდუქციას. ეს მოვლენები საფუძვლად უდევს ელექტრულ წრედებს, ძრავებს, გენერატორებსა და ელექტრომაგნიტურ კავშირს.",
      sections: [
        ["ელექტრული მუხტი და კულონის კანონი", "ელექტრული მუხტი მატერიის თვისებაა. ერთნაირი ნიშნით დამუხტული სხეულები განიზიდება, ხოლო საწინააღმდეგო ნიშნით დამუხტული — მიიზიდება. ორ უძრავ წერტილოვან მუხტს შორის ძალა მათ შემაერთებელი წრფის გასწვრივ მოქმედებს.", "F = k|q₁q₂|/r²", "F — ელექტრული ძალა (ნ); q₁, q₂ — მუხტები (კ); r — დაშორება (მ); k — კულონის მუდმივა.", "იზოლირებულ სისტემაში სრული ელექტრული მუხტი მუდმივია — მუხტი შენახვის კანონს ემორჩილება."],
        ["ელექტრული ველი და პოტენციალი", "ელექტრული ველი განსაზღვრავს ძალას, რომელიც ერთეულ დადებით საცდელ მუხტზე იმოქმედებდა. ელექტრული პოტენციალი კი ერთეულ მუხტზე მოსულ პოტენციურ ენერგიას აღწერს.", "E = F/q     |     V = Ep/q", "E — ელექტრული ველის დაძაბულობა (ნ/კ); F — ძალა (ნ); q — საცდელი მუხტი (კ); V — პოტენციალი (ვ); Ep — პოტენციური ენერგია (ჯ).", "ერთგვაროვან ველში პოტენციალთა სხვაობის მოდულია ΔV = Ed, როდესაც გადაადგილება ველის მიმართულებით ხდება."],
        ["დენი, ძაბვა და წინაღობა", "ელექტრული დენი არის დროის ერთეულში გამტარის განივკვეთში გავლილი მუხტი. ძაბვა არის ენერგია ერთეულ მუხტზე. წინაღობა ახასიათებს კომპონენტის მიერ დენის წინააღმდეგობას.", "I = Δq/Δt     |     V = IR", "I — დენის ძალა (ა); Δq — მუხტი (კ); Δt — დრო (წმ); V — ძაბვა (ვ); R — წინაღობა (ომი).", "ომის კანონი მოქმედებს ომურ გამტარებზე, როდესაც ფიზიკური პირობები, მაგალითად ტემპერატურა, უცვლელია."],
        ["ელექტრული სიმძლავრე და ენერგია", "ელექტრული სიმძლავრე არის ელექტრული ენერგიის გადაცემის სისწრაფე. რეზისტორში ელექტრული ენერგია, ჩვეულებრივ, სითბურ ენერგიად გარდაიქმნება.", "P = VI = I²R = V²/R", "P — სიმძლავრე (ვტ); V — ძაბვა (ვ); I — დენის ძალა (ა); R — წინაღობა (ომი).", "მუდმივი სიმძლავრისას t დროში გადაცემული ენერგიაა E = Pt."],
        ["მიმდევრობითი და პარალელური წრედები", "მიმდევრობით შეერთებულ წრედში ყველა კომპონენტში ერთი და იგივე დენი გადის, ხოლო ძაბვები იკრიბება. პარალელურ წრედში ყველა განშტოებაზე ძაბვა ერთნაირია, ხოლო დენები იკრიბება.", "მიმდევრობით: Req = R₁ + R₂     |     პარალელურად: 1/Req = Σ(1/Rᵢ)", "Req — ეკვივალენტური წინაღობა (ომი); Rᵢ — თითოეული კომპონენტის წინაღობა (ომი).", "პარალელური შეერთებისას ეკვივალენტური წინაღობა უმცირეს ცალკეულ წინაღობაზეც ნაკლებია."],
        ["მაგნიტური ველი და ძალები", "მაგნიტურ ველს ქმნის მაგნიტები და მოძრავი ელექტრული მუხტები. მაგნიტურ ველში მოძრავ მუხტზე შეიძლება იმოქმედოს ძალამ, რომელიც სიჩქარისა და ველის მიმართ მართობულია.", "F = qvB sin θ     |     F = BIL sin θ", "q — მუხტი (კ); v — სიჩქარე (მ/წმ); B — მაგნიტური ინდუქცია (ტ); I — დენის ძალა (ა); L — ველში მოქცეული გამტარის სიგრძე (მ); θ — შესაბამისი კუთხე.", "უძრავ მუხტზე მაგნიტური ძალა არ მოქმედებს. ძალის მიმართულება დამოკიდებულია მუხტის ნიშანსა და დენის მიმართულებაზე."],
        ["ელექტრომაგნიტური ინდუქცია", "მაგნიტური ნაკადის ცვლილება წრედში ინდუქციის ელექტრომამოძრავებელ ძალას წარმოქმნის. ეს მოვლენა გამოიყენება გენერატორებში, ტრანსფორმატორებსა და სენსორებში.", "ε = −N ΔΦB/Δt", "ε — ინდუქციის ემძ (ვ); N — ხვიების რაოდენობა; ΔΦB — მაგნიტური ნაკადის ცვლილება (ვბ); Δt — დროის შუალედი (წმ).", "მინუს ნიშანი გამოხატავს ლენცის კანონს: ინდუქციური ეფექტი ეწინააღმდეგება იმ მაგნიტური ნაკადის ცვლილებას, რომელმაც ის წარმოქმნა."],
        ["ელექტრომაგნიტური ტალღები", "ცვალებად ელექტრულ და მაგნიტურ ველებს შეუძლიათ სივრცეში ელექტრომაგნიტური ტალღის გავრცელება. ასეთი ტალღები ენერგიას გადააქვს და ვაკუუმში სინათლის სიჩქარით ვრცელდება.", "c = λf", "c — სინათლის სიჩქარე (მ/წმ); λ — ტალღის სიგრძე (მ); f — სიხშირე (ჰც).", "რადიოტალღები, მიკროტალღები, ინფრაწითელი, ხილული, ულტრაიისფერი, რენტგენისა და გამა გამოსხივება ელექტრომაგნიტური სპექტრის ნაწილებია."]
      ]
    }
  }
};

export default function SiteShell() {
  const [active, setActive] = useState("mechanics");
  const [language, setLanguage] = useState<"ka" | "en">("ka");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("physics-theme");
    if (saved === "dark") setDark(true);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("physics-theme", dark ? "dark" : "light");
  }, [dark]);
  const topic = topics.find((item) => item.id === active)!;
  const translated = ka.topics[active as keyof typeof ka.topics];
  const isKa = language === "ka";

  return <div className="site">
    <header className="topbar">
      <Link href="/" className="brand"><span className="brand-mark">φ</span><span>{isKa ? ka.brand : "PHYSICS / THEORY"}</span></Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link className="nav-link active" href="/">{isKa ? ka.nav[0] : "Main"}</Link>
        <Link className="nav-link" href="/physicists">{isKa ? ka.nav[1] : "Physicists"}</Link>
        <Link className="nav-link" href="/about">{isKa ? ka.nav[2] : "About us"}</Link>
        <Link className="nav-link" href="/questions">{isKa ? ka.nav[3] : "Questions"}</Link>
      </nav>
      <div className="header-actions"><button className="language-toggle" onClick={() => setLanguage(isKa ? "en" : "ka")} aria-label="Change language">{isKa ? "GE" : "EN"} <span>· {isKa ? "EN" : "GE"}</span></button><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme" title="Toggle color theme"><span>{dark ? "☀" : "☾"}</span><span className="toggle-label">{dark ? (isKa ? "ნათელი" : "Light") : (isKa ? "მუქი" : "Dark")}</span></button></div>
    </header>

    <main className="main-content">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> {isKa ? ka.heroEyebrow : "THE UNIVERSE, EXPLAINED"}</div>
          <h1>{isKa ? ka.heroTitle : <>Discover the<br/><span>language of nature.</span></>}</h1>
          <p className="hero-description">{isKa ? ka.heroDescription : "Explore the ideas and laws that shape our universe, from the motion of planets to the behavior of light and energy."}</p>
          <a className="hero-cta" href="#theory">{isKa ? ka.explore : "Explore the theory"} <span>↘</span></a>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of an orbiting planet">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
          <div className="planet"><div className="planet-glow"></div></div><span className="star star-one">✳</span><span className="star star-two">✦</span><span className="star star-three">·</span>
          <div className="art-caption"><span>{isKa ? ka.fig : "FIG. 001"}</span><span>{isKa ? ka.art : "ORDER IN MOTION"}</span></div>
        </div>
      </section>

      <section className="theory-section" id="theory">
        <div className="section-heading"><div><div className="eyebrow muted">{isKa ? ka.knowledge : "THE KNOWLEDGE BASE"}</div><h2>{isKa ? ka.exploreTitle : "Explore the fundamentals"}</h2></div><p>{isKa ? ka.exploreSub : "Four pillars. One physical world."}</p></div>
        <div className="topic-tabs" role="tablist" aria-label="Physics topics">
          {topics.map((item, index) => <button key={item.id} role="tab" aria-selected={active === item.id} className={`topic-tab ${active === item.id ? "selected" : ""}`} onClick={() => setActive(item.id)}><span className="tab-number">0{index + 1}</span><span>{isKa ? ka.topics[item.id as keyof typeof ka.topics].label : item.label}</span><span className="tab-arrow">↗</span></button>)}
        </div>
        <article className="topic-panel" role="tabpanel">
          <div className="topic-intro">
            <div className="eyebrow muted">{isKa ? translated.eyebrow : topic.eyebrow}</div><h3>{isKa ? translated.title : topic.title}</h3><p>{isKa ? translated.intro : topic.intro}</p>
            <div className="topic-note"><span className="note-icon">✳</span><span>{isKa ? "ფიზიკა მხოლოდ ფორმულების ერთობლიობა არ არის — ეს არის ჩვენს გარშემო არსებული სამყაროს გაგებისა და წინასწარმეტყველების გზა." : "Physics is not just a collection of formulas. It is a way to understand and predict the world around us."}</span></div>
          </div>
          <div className="concept-list">
            {topic.sections.map((section, index) => <section className="concept" key={section.heading}><div className="concept-index">0{index + 1}</div><div className="concept-body"><h4>{isKa ? translated.sections[index][0] : section.heading}</h4><p>{isKa ? translated.sections[index][1] : section.body}</p><div className="formula">{isKa ? translated.sections[index][2] : section.formula}</div><p className="variables"><strong>{isKa ? "სადაც:" : "Where:"}</strong> {isKa ? translated.sections[index][3] : section.variables}</p><p className="concept-extra">{isKa ? translated.sections[index][4] : section.extra}</p></div></section>)}
          </div>
        </article>
      </section>
      <footer className="footer"><span>PHYSICS / THEORY</span><span>{isKa ? ka.footer : "Curiosity is the beginning of understanding."}</span><span>© 2026</span></footer>
    </main>
  </div>;
}
