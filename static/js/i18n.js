
const DICT = {
  en: { app_title:"VASUNDHARA", language:"Language", home:"Home", community:"Community", smart_advice:"Smart Advice" },
  hi: { app_title:"वसुंधरा", language:"भाषा", home:"होम", community:"समुदाय", smart_advice:"स्मार्ट सलाह" },
  bn: { app_title:"বাসুন্ধরা", language:"ভাষা", home:"হোম", community:"কমিউনিটি", smart_advice:"স্মার্ট পরামর্শ" },
  te: { app_title:"వసుంధర", language:"భాష", home:"హోం", community:"కమ్యూనిటీ", smart_advice:"స్మార్ట్ సలహా" },
  mr: { app_title:"वसुंधरा", language:"भाषा", home:"होम", community:"समुदाय", smart_advice:"स्मार्ट सल्ला" },
  ta: { app_title:"வசுந்தரா", language:"மொழி", home:"முகப்பு", community:"சமூகம்", smart_advice:"ஸ்மார்ட் ஆலோசனை" },
  gu: { app_title:"વસુંધરા", language:"ભાષા", home:"હોમ", community:"સમુદાય", smart_advice:"સ્માર્ટ સલાહ" },
  kn: { app_title:"ವಸುಂಧರಾ", language:"ಭಾಷೆ", home:"ಮುಖಪುಟ", community:"ಸಮುದಾಯ", smart_advice:"ಸ್ಮಾರ್ಟ್ ಸಲಹೆ" },
  pa: { app_title:"ਵਸੁੰਧਰਾ", language:"ਭਾਸ਼ਾ", home:"ਘਰ", community:"ਕਮਿਊਨਿਟੀ", smart_advice:"ਸਮਾਰਟ ਸਲਾਹ" },
  ml: { app_title:"വസുന്ധര", language:"ഭാഷ", home:"ഹോം", community:"കമ്മ്യൂണിറ്റി", smart_advice:"സ്മാർട്ട് ഉപദേശം" }
};

function applyLang(lang) {
  const dict = DICT[lang] || DICT.en;
  document.documentElement.lang = lang;
  // Update elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    if (dict[key]) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", dict[key]);
      } else {
        el.textContent = dict[key];
      }
    }
  });
  document.title = dict["app_title"] || "VASUNDHARA";
}

function getSavedLang(){ return localStorage.getItem("lang") || "en"; }
function setSavedLang(l){ localStorage.setItem("lang", l); }

window.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("lang-switch");
  if (select) {
    const current = getSavedLang();
    select.value = current;
    applyLang(current);
    select.addEventListener("change", () => {
      const l = select.value;
      setSavedLang(l);
      applyLang(l);
    });
  } else {
    applyLang(getSavedLang());
  }
});

// Extended translations
const EXTRA_DICT = {'en': {'login': 'Login', 'register': 'Register', 'logout': 'Logout', 'username': 'Username', 'password': 'Password', 'confirm_password': 'Confirm Password', 'create_post': 'Create Post', 'farmer_knowledge': 'Farmer Knowledge Sharing', 'my_points': 'My Points', 'title': 'Title', 'crop': 'Crop', 'content': 'Content', 'share_tip': 'Share your tip or question…', 'post_btn': 'Post', 'no_posts': 'No posts found.'}, 'hi': {'login': 'लॉगिन', 'register': 'रजिस्टर', 'logout': 'लॉगआउट', 'username': 'उपयोगकर्ता नाम', 'password': 'पासवर्ड', 'confirm_password': 'पासवर्ड की पुष्टि करें', 'create_post': 'पोस्ट बनाएं', 'farmer_knowledge': 'किसान ज्ञान साझा', 'my_points': 'मेरे अंक', 'title': 'शीर्षक', 'crop': 'फसल', 'content': 'सामग्री', 'share_tip': 'अपनी टिप या प्रश्न साझा करें…', 'post_btn': 'पोस्ट करें', 'no_posts': 'कोई पोस्ट नहीं मिली।'}, 'bn': {'login': 'লগইন', 'register': 'রেজিস্টার', 'logout': 'লগআউট', 'username': 'ব্যবহারকারীর নাম', 'password': 'পাসওয়ার্ড', 'confirm_password': 'পাসওয়ার্ড নিশ্চিত করুন', 'create_post': 'পোস্ট তৈরি করুন', 'farmer_knowledge': 'কৃষক জ্ঞান শেয়ারিং', 'my_points': 'আমার পয়েন্ট', 'title': 'শিরোনাম', 'crop': 'ফসল', 'content': 'বিষয়বস্তু', 'share_tip': 'আপনার টিপ বা প্রশ্ন শেয়ার করুন…', 'post_btn': 'পোস্ট করুন', 'no_posts': 'কোনো পোস্ট পাওয়া যায়নি।'}};
Object.keys(EXTRA_DICT).forEach(lang=>{if(DICT[lang]){Object.assign(DICT[lang], EXTRA_DICT[lang]);}});
