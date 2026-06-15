/* ----------------------------------------------------
   BHOOMIEYE AI - ENHANCED APPLICATION LOGIC
---------------------------------------------------- */

// 1. DYNAMIC TRANSLATIONS TABLE
const TRANSLATIONS = {
    en: {
        tagline: "Smart Farmer Assistant",
        offline_banner: "Working in Offline Mode",
        weather_scattered: "Scattered Showers",
        weather_loc: "Bhopal, MP",
        alert_title: "Rain Alert (Next 4 Hours)",
        alert_desc: "Heavy rain expected. Postpone fertilizer spraying & secure harvested crop piles.",
        dash_perf_score: "Farming Performance Score",
        score_good: "Good",
        score_tip: "Score is up 5%! Water efficiency is high, but check tomato plants for early leaf spots.",
        metric_crop_health: "Crop Health",
        metric_soil_ph: "Soil pH",
        metric_soil_moist: "Moisture",
        metric_yield: "Est. Yield",
        dash_yield_trend: "Estimated Yield & Profits",
        dash_seasonal: "Seasonal",
        dash_projected_profit: "Predicted Net Profit",
        ai_advice_title: "BhoomiEye Smart Tip",
        ai_advice_text: "Soil moisture level is optimal. Start planting seeds in Zone B tomorrow morning between 6:00 AM and 9:00 AM for maximum seed emergence.",
        nav_home: "Home",
        nav_scan: "Scan Crop",
        nav_soil_water: "Soil & Water",
        nav_chat: "AI Chatbot",
        nav_market_mandi: "Market Mandi",
        scan_ready: "Point Camera or Upload Photo",
        scan_desc_helper: "Drag and drop or select crop image file below to run BhoomiEye AI vision",
        cam_live: "Live Cam",
        cam_upload: "Upload",
        scan_sample_title: "Quick Test Templates (Touch to Test AI)",
        sample_tomato: "Tomato Blight",
        sample_rice: "Healthy Rice",
        sample_wheat: "Wheat Rust",
        sample_corn: "Corn Def.",
        rep_type: "Growth Stage & Crop Type",
        rep_cause: "Causes / Origin",
        rep_organic: "Organic Control (Recommended)",
        rep_chemical: "Chemical Treatment",
        rep_fertilizer: "Fertilizer Recommendation",
        rep_recovery: "Estimated Recovery Time",
        rep_save: "Save Report Offline",
        rep_buy: "Buy Treat Stock",
        soil_header: "Analyze Soil & Land",
        soil_hint: "Slide values to simulate soil chemical analyzer results:",
        soil_ph_lbl: "Soil pH (Acidity)",
        soil_moist_lbl: "Moisture Level (%)",
        soil_nitrogen_lbl: "NPK Chemical Profile",
        soil_btn: "Generate Land Report",
        soil_rep_title: "Land Quality Analysis",
        soil_rep_ph: "pH Evaluation",
        soil_rep_fertility: "Fertility Level",
        soil_rep_crops: "Recommended Crops",
        soil_rep_rotation: "Crop Rotation Suggestion",
        soil_rep_yield: "Expected Yield Boost",
        soil_rep_profit: "Profit Potential",
        water_system_title: "Smart Water Calculator",
        water_hint: "Input crop details to compute exact liters per acre needed today:",
        water_crop_select: "Select Crop",
        water_soil_select: "Select Soil Type",
        water_weather_sim: "Current Climate (Simulated Temp)",
        water_btn: "Calculate Irrigation Water",
        water_per_acre: "per acre / day",
        irrigation_time: "Best Irrigation Window",
        water_frequency: "Watering Frequency",
        water_savings: "AI Water Saving Tip",
        crop_rice: "Rice (Paddy)",
        crop_tomato: "Tomato",
        crop_wheat: "Wheat",
        crop_corn: "Corn",
        crop_cotton: "Cotton",
        crop_chickpea: "Chickpeas",
        crop_sunflower: "Sunflower",
        soil_clay: "Clay Soil",
        soil_loamy: "Loamy Soil",
        soil_sandy: "Sandy Soil",
        npk_low: "Low NPK (Needs Fertilizer)",
        npk_medium: "Medium NPK (Standard Soil)",
        npk_high: "High NPK (Fertile Soil)",
        mkt_hot: "HOT TREND",
        mkt_recommendation_title: "AI Seasonal High Profit Crop",
        mkt_recommendation_desc: "Based on summer soil pH 6.4, low rain warning, and current Delhi Mandi indexes, Chickpea and Sunflower Seeds will generate 25% higher profit margins than Rice this cycle.",
        mkt_mandi_prices: "Mandi Live Price Index",
        th_crop: "Crop",
        th_mandi: "Mandi",
        th_price: "Price / Qtl",
        th_trend: "Trend",
        mkt_profit_est: "Farming Profit Estimator",
        mkt_est_acres: "Cultivated Land (Acres)",
        mkt_est_crop: "Select Crop to Estimate",
        mkt_est_btn: "Estimate Crop Profits",
        est_cost: "Total Cost",
        est_revenue: "Est. Market Value Revenue",
        est_net_profit: "Estimated Net Profit",
        st_buy_tab: "Buy Inputs",
        st_sell_tab: "Sell Produce",
        cart_title: "Your Seed Cart",
        sell_header: "Create Sell Offer",
        sell_desc: "List your crops directly to mandi wholesalers and organic buyers",
        sell_crop_name: "Select Crop to Sell",
        sell_qty: "Quantity (Quintals)",
        sell_price: "Expected Price / Quintal (₹)",
        sell_btn: "Post to Mandi Marketplace",
        sell_wholesaler_inq: "Active Wholesaler Buying Offers",
        off_header: "Saved Scanning Reports",
        off_desc: "These crop diagnoses and soil cards are cached in storage and accessible without network connection.",
        off_empty: "No reports saved yet. Go to the Scanner tab and save reports to view them offline.",
        settings_header: "App Settings",
        settings_lang_sec: "Switch Language",
        settings_voice_sec: "Voice Assistant Settings",
        set_voice_assist: "Enable Audio Autoplay Advice",
        set_voice_speed: "Voice Speed Rate",
        set_connectivity: "Simulate Internet Toggle",
        set_offline_sim: "Force Offline Mode (Simulate)",
        splash_slogan: "Smart Vision for Smart Farming",
        splash_btn: "Start Farming / खेती शुरू करें",
        hud_scanning: "Reading uploaded image bytes...",
        chat_agent: "BhoomiEye",
        chat_placeholder: "Ask a question about farming...",
        chat_welcome_speech: "Hello! I am your BhoomiEye Assistant. How can I help you today? You can ask me questions about leaf diseases, seeds, fertilizer doses, or planting season.",
        chip_wheat_fert: "Wheat Fertilizer",
        chip_tomato_blight: "Tomato Blight",
        chip_rotation: "Clay Crop Rotation",
        chip_paddy_price: "Paddy Mandi Price",
        btn_run_ai: "Run AI Vision Diagnostics",
        score_excellent: "Excellent",
        score_warning: "Warning",
        score_fair: "Fair",
        score_good: "Good",
        alert_tomato_title: "Late Blight Alert",
        alert_tomato_desc: "High humidity detected. Tomato Late Blight infection confirmed. Prune leaves and apply copper fungicide.",
        alert_rice_title: "Healthy Paddy",
        alert_rice_desc: "Paddy growth is optimal. Maintain current water standing levels at 5cm.",
        alert_wheat_title: "Stripe Rust Alert",
        alert_wheat_desc: "Yellow stripe rust spores detected on wheat leaf. Spray Propiconazole fungicide immediately.",
        alert_corn_title: "Nutrient Deficiency Alert",
        alert_corn_desc: "Severe nitrogen shortage detected in corn leaf. Apply side-dressing of urea.",
        tip_tomato: "Tomato Blight detected. Spray copper soap fungicides or neem oil mixture every 7 days.",
        tip_rice: "Paddy condition is excellent. Keep organic cow manure compost applications active.",
        tip_wheat: "Stripe Rust detected. Spray solution of fermented curd and water (1:10 ratio) or liquid seaweed extract.",
        tip_corn: "Nitrogen Deficiency detected. Spread well-rotted vermicompost or side-dress urea.",
        dash_last_scan_title: "Last Scanned Crop",
        warning_photo_req: "Photo Input Required",
        warning_photo_desc: "Please turn on Live Cam or Upload a crop photo first."
    },
    hi: {
        tagline: "स्मार्ट किसान सहायक",
        offline_banner: "ऑफ़लाइन मोड में काम कर रहा है",
        weather_scattered: "रुक-रुक कर बारिश",
        weather_loc: "भोपाल, मध्य प्रदेश",
        alert_title: "बारिश की चेतावनी (अगले 4 घंटे)",
        alert_desc: "भारी बारिश की संभावना। उर्वरक छिड़काव स्थगित करें और कटी हुई फसल को सुरक्षित रखें।",
        dash_perf_score: "कृषि प्रदर्शन स्कोर",
        score_good: "अच्छा",
        score_tip: "स्कोर 5% बढ़ा! जल उपयोग सही है, लेकिन टमाटर के पत्तों में बीमारी के शुरुआती धब्बों की जांच करें।",
        metric_crop_health: "फसल स्वास्थ्य",
        metric_soil_ph: "मिट्टी पीएच",
        metric_soil_moist: "नमी स्तर",
        metric_yield: "अनुमानित उपज",
        dash_yield_trend: "अनुमानित उपज और लाभ",
        dash_seasonal: "मौसमी",
        dash_projected_profit: "अनुमानित शुद्ध लाभ",
        ai_advice_title: "भूमिआई स्मार्ट टिप",
        ai_advice_text: "मिट्टी में नमी का स्तर सही है। अधिकतम अंकुरण के लिए कल सुबह 6:00 से 9:00 बजे के बीच बीज लगाना शुरू करें।",
        nav_home: "मुख्य पृष्ठ",
        nav_scan: "स्कैन फसल",
        nav_soil_water: "मिट्टी और पानी",
        nav_chat: "एआई चैटबॉट",
        nav_market_mandi: "बाज़ार मंडी",
        scan_ready: "कैमरा सामने लाएं या फोटो अपलोड करें",
        scan_desc_helper: "BhoomiEye AI चलाने के लिए नीचे दी गई फसल की तस्वीर चुनें या अपलोड करें",
        cam_live: "लाइव कैमरा",
        cam_upload: "अपलोड",
        scan_sample_title: "त्वरित परीक्षण (स्कैन करने के लिए छुएं)",
        sample_tomato: "टमाटर झुलसा",
        sample_rice: "स्वस्थ धान",
        sample_wheat: "गेहूं रतुआ",
        sample_corn: "मक्का कमी",
        rep_type: "विकास चरण और फसल का प्रकार",
        rep_cause: "समस्या का कारण / उत्पत्ति",
        rep_organic: "जैविक रोकथाम (अनुशंसित)",
        rep_chemical: "रासायनिक उपचार",
        rep_fertilizer: "उर्वरक की सिफारिश",
        rep_recovery: "अनुमानित सुधार का समय",
        rep_save: "रिपोर्ट सुरक्षित करें",
        rep_buy: "दवाई खरीदें",
        soil_header: "मिट्टी और भूमि विश्लेषण",
        soil_hint: "मिट्टी के रासायनिक मान बदलने के लिए स्लाइडर खिसकाएं:",
        soil_ph_lbl: "मिट्टी पीएच (अम्लता)",
        soil_moist_lbl: "नमी प्रतिशत (%)",
        soil_nitrogen_lbl: "एनपीके रासायनिक स्तर",
        soil_btn: "भूमि रिपोर्ट बनाएं",
        soil_rep_title: "भूमि गुणवत्ता विश्लेषण",
        soil_rep_ph: "पीएच मूल्यांकन",
        soil_rep_fertility: "उर्वरता स्तर",
        soil_rep_crops: "अनुशंसित फसलें",
        soil_rep_rotation: "फसल चक्र सुझाव",
        soil_rep_yield: "संभावित उपज वृद्धि",
        soil_rep_profit: "लाभ की संभावना",
        water_system_title: "स्मार्ट जल गणक",
        water_hint: "आज प्रति एकड़ पानी की सही मात्रा जानने के लिए फसल विवरण दर्ज करें:",
        water_crop_select: "फसल चुनें",
        water_soil_select: "मिट्टी का प्रकार",
        water_weather_sim: "वर्तमान मौसम (तापमान)",
        water_btn: "सिंचाई पानी की गणना करें",
        water_per_acre: "प्रति एकड़ / दिन",
        irrigation_time: "सिंचाई का सबसे अच्छा समय",
        water_frequency: "पानी देने की आवृत्ति",
        water_savings: "स्मार्ट जल बचत टिप",
        crop_rice: "धान (चावल)",
        crop_tomato: "टमाटर",
        crop_wheat: "गेहूं",
        crop_corn: "मक्का",
        crop_cotton: "कपास",
        crop_chickpea: "चना",
        crop_sunflower: "सूरजमुखी",
        soil_clay: "चिकनी मिट्टी",
        soil_loamy: "दोमट मिट्टी",
        soil_sandy: "रेतीली मिट्टी",
        npk_low: "कम एनपीके (उर्वरक की आवश्यकता)",
        npk_medium: "मध्यम एनपीके (सामान्य मिट्टी)",
        npk_high: "उच्च एनपीके (उपजाऊ मिट्टी)",
        mkt_hot: "तेज़ रुझान",
        mkt_recommendation_title: "अधिक लाभ देने वाली फसल",
        mkt_recommendation_desc: "गर्मियों की मिट्टी और कम बारिश की चेतावनी के आधार पर, चना और सूरजमुखी धान की तुलना में 25% अधिक लाभ देंगे।",
        mkt_mandi_prices: "मंडी लाइव भाव",
        th_crop: "फसल",
        th_mandi: "मंडी",
        th_price: "भाव / क्विंटल",
        th_trend: "रुझान",
        mkt_profit_est: "खेती लाभ अनुमानक",
        mkt_est_acres: "कुल भूमि (एकड़)",
        mkt_est_crop: "फसल चुनें",
        mkt_est_btn: "फसल लाभ का अनुमान लगाएं",
        est_cost: "कुल लागत",
        est_revenue: "अनुमानित कुल आय",
        est_net_profit: "अनुमानित शुद्ध लाभ",
        st_buy_tab: "इनपुट खरीदें",
        st_sell_tab: "फसल बेचें",
        cart_title: "आपकी कार्ट",
        sell_header: "बिक्री प्रस्ताव बनाएं",
        sell_desc: "अपनी फसल सीधे थोक विक्रेताओं और जैविक खरीदारों को बेचें",
        sell_crop_name: "बेचने वाली फसल",
        sell_qty: "मात्रा (क्विंटल)",
        sell_price: "अपेक्षित मूल्य / क्विंटल (₹)",
        sell_btn: "बाज़ार में पोस्ट करें",
        sell_wholesaler_inq: "थोक व्यापारी की सक्रिय मांग",
        off_header: "सुरक्षित स्कैन रिपोर्ट",
        off_desc: "ये रिपोर्ट आपके फोन में सुरक्षित हैं और बिना इंटरनेट के भी देखी जा सकती हैं।",
        off_empty: "अभी तक कोई रिपोर्ट सुरक्षित नहीं है। स्कैन टैब पर जाएं और सुरक्षित करें।",
        settings_header: "ऐप सेटिंग्स",
        settings_lang_sec: "भाषा बदलें",
        settings_voice_sec: "आवाज सहायक सेटिंग्स",
        set_voice_assist: "आवाज में सलाह अपने आप चालू करें",
        set_voice_speed: "बोलने की गति",
        set_connectivity: "इंटरनेट सिम्युलेटर",
        set_offline_sim: "फ़ोर्स ऑफ़लाइन मोड (सिमुलेशन)",
        splash_slogan: "स्मार्ट खेती के लिए स्मार्ट विज़न",
        splash_btn: "खेती शुरू करें",
        hud_scanning: "तस्वीर पढ़ी जा रही है...",
        chat_agent: "भूमिआई",
        chat_placeholder: "खेती के बारे में सवाल पूछें...",
        chat_welcome_speech: "नमस्ते! मैं आपका भूमिआई सहायक हूँ। आज मैं आपकी क्या मदद कर सकता हूँ? आप मुझसे फसल रोग, बीज, उर्वरक की खुराक या बुवाई के मौसम के बारे में पूछ सकते हैं।",
        chip_wheat_fert: "गेहूं उर्वरक",
        chip_tomato_blight: "टमाटर झुलसा",
        chip_rotation: "चिकनी मिट्टी चक्र",
        chip_paddy_price: "धान मंडी भाव",
        btn_run_ai: "एआई विज़न जांच शुरू करें",
        score_excellent: "उत्कृष्ट",
        score_warning: "चेतावनी",
        score_fair: "ठीक",
        score_good: "अच्छा",
        alert_tomato_title: "झुलसा रोग की चेतावनी",
        alert_tomato_desc: "उच्च नमी पाई गई। टमाटर लेट ब्लाइट संक्रमण की पुष्टि हुई। पत्तियाँ काटें और कवकनाशी छिड़कें।",
        alert_rice_title: "स्वस्थ धान",
        alert_rice_desc: "धान की वृद्धि उत्तम है। पानी का स्तर 5 सेंटीमीटर बनाए रखें।",
        alert_wheat_title: "पीला रतुआ चेतावनी",
        alert_wheat_desc: "गेहूं के पत्ते पर पीला रतुआ पाया गया। तुरंत प्रोपिकोनाज़ोल कवकनाशी का छिड़काव करें।",
        alert_corn_title: "पोषक तत्वों की कमी",
        alert_corn_desc: "मक्के के पत्ते में गंभीर नाइट्रोजन की कमी। यूरिया का छिड़काव करें।",
        tip_tomato: "टमाटर झुलसा मिला। हर 7 दिनों में कॉपर साबुन कवकनाशी या नीम के तेल का छिड़काव करें।",
        tip_rice: "धान की स्थिति उत्कृष्ट है। जैविक गोबर खाद का प्रयोग जारी रखें।",
        tip_wheat: "पीला रतुआ मिला। छाछ और पानी का घोल (1:10 अनुपात) या समुद्री शैवाल का छिड़काव करें।",
        tip_corn: "नाइट्रोजन की कमी मिली। वर्मीकम्पोस्ट डालें या यूरिया का प्रयोग करें।",
        dash_last_scan_title: "पिछला स्कैन पीक",
        warning_photo_req: "तस्वीर आवश्यक है",
        warning_photo_desc: "कृपया पहले लाइव कैमरा चालू करें या फसल की फोटो अपलोड करें।"
    },
    bn: {
        tagline: "স্মার্ট কৃষক সাহায্যকারী",
        offline_banner: "অফলাইন মোডে চলছে",
        weather_scattered: "মাঝারি বৃষ্টিপাত",
        weather_loc: "ভোপাল, এমপি",
        alert_title: "বৃষ্টির সতর্কতা (আগামী ৪ ঘণ্টা)",
        alert_desc: "ভারী বৃষ্টির সম্ভাবনা। সার ছিটানো স্থগিত রাখুন এবং কাটা ফসল নিরাপদ করুন।",
        dash_perf_score: "কৃষি পারফরম্যান্স স্কোর",
        score_good: "ভালো",
        score_tip: "স্কোর ৫% বেড়েছে! জল সাশ্রয় ভালো, তবে টমেটো গাছে রোগ পরীক্ষা করুন।",
        metric_crop_health: "ফসল স্বাস্থ্য",
        metric_soil_ph: "মাটি pH",
        metric_soil_moist: "আর্দ্রতা",
        metric_yield: "ফলন অনু.",
        dash_yield_trend: "আনুমানিক ফলন ও লাভ",
        dash_seasonal: "ঋতু ভিত্তিক",
        dash_projected_profit: "প্রত্যাশিত নিট লাভ",
        ai_advice_title: "ভূমিয়াই স্মার্ট পরামর্শ",
        ai_advice_text: "মাটির আর্দ্রতা আদর্শ। সর্বোচ্চ অঙ্কুরোদগমের জন্য আগামীকাল সকাল ৬:০০ থেকে ৯:০০ এর মধ্যে বীজ রোপণ করুন।",
        nav_home: "হোম",
        nav_scan: "স্ক্যান ফসল",
        nav_soil_water: "মাটি ও জল",
        nav_chat: "এআই চ্যাটবট",
        nav_market_mandi: "বাজার ও দর",
        scan_ready: "ক্যামেরা পাতার দিকে ধরুন বা ছবি দিন",
        scan_desc_helper: "BhoomiEye AI স্ক্যান করতে নিচে ছবির ওপর স্পর্শ করুন বা ফাইল আপলোড করুন",
        cam_live: "লাইভ ক্যামেরা",
        cam_upload: "আপলোড",
        scan_sample_title: "সহজ পরীক্ষা (ট্যাপ করে স্ক্যান করুন)",
        sample_tomato: "টমেটো ব্লাইট",
        sample_rice: "সুস্থ ধান",
        sample_wheat: "গম মরচে",
        sample_corn: "ভুট্টা ঘাটতি",
        rep_type: "বৃদ্ধির পর্যায় ও ফসলের ধরন",
        rep_cause: "কারন / উৎস",
        rep_organic: "জৈবিক নিয়ন্ত্রণ",
        rep_chemical: "রাসায়নিক চিকিৎসা",
        rep_fertilizer: "সার সুপারিশ",
        rep_recovery: "আরোগ্যের সময়",
        rep_save: "অফলাইনে সংরক্ষণ",
        rep_buy: "ওষুধ কিনুন",
        soil_header: "মাটি ও জমি বিশ্লেষণ",
        soil_hint: "স্লাইডার সরিয়ে মাটির মান পরিবর্তন করুন:",
        soil_ph_lbl: "মাটির pH (অম্লতা)",
        soil_moist_lbl: "আর্দ্রতার মাত্রা (%)",
        soil_nitrogen_lbl: "NPK সারের অনুপাত",
        soil_btn: "জমি রিপোর্ট তৈরি করুন",
        soil_rep_title: "জমি মান বিশ্লেষণ",
        soil_rep_ph: "pH মূল্যায়ন",
        soil_rep_fertility: "উর্বরতা স্তর",
        soil_rep_crops: "প্রস্তাবিত ফসল",
        soil_rep_rotation: "فসল चक्र सुझाव",
        soil_rep_yield: "প্রত্যাশিত ফলন বৃদ্ধি",
        soil_rep_profit: "লাভের সম্ভাবনা",
        water_system_title: "স্মার্ট জল পরিমাপক",
        water_hint: "আজ একর প্রতি জলের সঠিক পরিমাণ জানতে বিবরণ দিন:",
        water_crop_select: "ফসল বাছুন",
        water_soil_select: "মাটির ধরন",
        water_weather_sim: "বর্তমান তাপমাত্রা",
        water_btn: "সেচের জলের হিসাব করুন",
        water_per_acre: "প্রতি একর / দিনে",
        irrigation_time: "সেচের সঠিক সময়",
        water_frequency: "জল দেওয়ার ব্যবধান",
        water_savings: "স্মার্ট জল সাশ্রয়ী পরামর্শ",
        crop_rice: "ধান (চাল)",
        crop_tomato: "টমেটো",
        crop_wheat: "গম",
        crop_corn: "ভুট্টা",
        crop_cotton: "তুলা",
        crop_chickpea: "ছোলা",
        crop_sunflower: "সূর্যমুখী",
        soil_clay: "এঁটেল মাটি",
        soil_loamy: "দোয়াশ মাটি",
        soil_sandy: "বেলে মাটি",
        npk_low: "কম NPK (সার প্রয়োজন)",
        npk_medium: "মাঝারি NPK (স্বাভাবিক মাটি)",
        npk_high: "উচ্চ NPK (উর্বর মাটি)",
        mkt_hot: "গরম খবর",
        mkt_recommendation_title: "লাভজনক ফসল নির্বাচন",
        mkt_recommendation_desc: "গ্রীষ্মকালীন মাটি ও কম বৃষ্টির সতর্কতার ভিত্তিতে, ছোলা ও সূর্যমুখী ধানের চেয়ে ২৫% বেশি লাভজনক হবে।",
        mkt_mandi_prices: "লাইভ বাজার দর",
        th_crop: "ফসল",
        th_mandi: "মন্ডি",
        th_price: "মূল্য / কুইন্টাল",
        th_trend: "গতিবিধি",
        mkt_profit_est: "লাভ অনুমানকারী",
        mkt_est_acres: "মোট চাষের জমি (একর)",
        mkt_est_crop: "ফসল বাছুন",
        mkt_est_btn: "লাভের হিসাব করুন",
        est_cost: "মোট খরচ",
        est_revenue: "আনুমানিক মোট আয়",
        est_net_profit: "আনুমানিক নিট লাভ",
        st_buy_tab: "উপকরণ কিনুন",
        st_sell_tab: "ফসল বিক্রি",
        cart_title: "আপনার ব্যাগ",
        sell_header: "বিক্রির বিজ্ঞাপন দিন",
        sell_desc: "আপনার ফসল সরাসরি পাইকারী বিক্রেতা এবং জৈব ক্রেতাদের কাছে বিক্রি করুন",
        sell_crop_name: "বিক্রয়যোগ্য ফসল",
        sell_qty: "পরিমাণ (কুইন্টাল)",
        sell_price: "আশাতীত মূল্য / কুইন্টাল (₹)",
        sell_btn: "বাজারে পোস্ট করুন",
        sell_wholesaler_inq: "পাইকারী ক্রেতাদের চাহিদা",
        off_header: "সংরক্ষিত রিপোর্ট সমূহ",
        off_desc: "এই রিপোর্টগুলি ফোনে সংরক্ষিত এবং ইন্টারনেট ছাড়াই অ্যাক্সেসযোগ্য।",
        off_empty: "কোনো রিপোর্ট সংরক্ষিত নেই। স্ক্যানার ট্যাবে গিয়ে সেভ করুন।",
        settings_header: "অ্যাপ সেটিংস",
        settings_lang_sec: "ভাষা পরিবর্তন",
        settings_voice_sec: "ভয়েস অ্যাসিস্ট্যান্ট সেটিংস",
        set_voice_assist: "ভয়েস স্বয়ংক্রিয়ভাবে চালানো",
        set_voice_speed: "ভয়েস স্পীড",
        set_connectivity: "ইন্টারনেট সিমুলেটর",
        set_offline_sim: "অফলাইন মোড বাধ্য করুন",
        splash_slogan: "স্মার্ট চাষের জন্য স্মার্ট ভিশন",
        splash_btn: "চাষ শুরু করুন",
        hud_scanning: "ছবি বিশ্লেষণ করা হচ্ছে...",
        chat_agent: "ভূমিয়াই",
        chat_placeholder: "চাষ সম্পর্কে প্রশ্ন করুন...",
        chat_welcome_speech: "হ্যালো! আমি আপনার ভূমিয়াই সহকারী। আমি আজ আপনাকে কীভাবে সাহায্য করতে পারি? আপনি আমাকে পাতার রোগ, বীজ, সারের ডোজ বা রোপণের মরসুম সম্পর্কে জিজ্ঞাসা করতে পারেন।",
        chip_wheat_fert: "গম সার",
        chip_tomato_blight: "টমেটো ব্লাইট",
        chip_rotation: "এঁটেল মাটি চক্র",
        chip_paddy_price: "ধানের বাজার দর",
        btn_run_ai: "এআই ভিশন বিশ্লেষণ শুরু করুন",
        score_excellent: "চমৎকার",
        score_warning: "সতর্কতা",
        score_fair: "মোটামুটি",
        score_good: "ভালো",
        alert_tomato_title: "লেট ব্লাইট সতর্কতা",
        alert_tomato_desc: "অতিরিক্ত আর্দ্রতা। টমেটো লেট ব্লাইট রোগ সনাক্ত হয়েছে। পাতা ছাঁটাই করুন ও ছত্রাকনাশক দিন।",
        alert_rice_title: "সুস্থ ধান",
        alert_rice_desc: "ধানের বৃদ্ধি চমৎকার। ৫ সেমি জল ধরে রাখুন।",
        alert_wheat_title: "গম মরচে সতর্কতা",
        alert_wheat_desc: "গমের পাতায় হলুদ মরচে সনাক্ত হয়েছে। অবিলম্বে প্রোপিকোনাজোল ছত্রাকনাশক ছিটান।",
        alert_corn_title: "পুষ্টির অভাব সতর্কতা",
        alert_corn_desc: "ভুট্টায় নাইট্রোজেনের তীব্র অভাব। ইউরিয়া সার প্রয়োগ করুন।",
        tip_tomato: "টমেটো ব্লাইট সনাক্ত। প্রতি ৭ দিনে কপার সোপ বা নিম তেল ছিটান।",
        tip_rice: "ধানের অবস্থা চমৎকার। জৈব গোবর সারের প্রয়োগ সচল রাখুন।",
        tip_wheat: "হলুদ মরচে সনাক্ত। গাঁজন করা দই ও জলের মিশ্রণ (১:১০ অনুপাত) ছিটান।",
        tip_corn: "নাইট্রোজেনের অভাব সনাক্ত। কেঁচো সার বা ইউরিয়া সার দিন।",
        dash_last_scan_title: "সর্বশেষ স্ক্যান করা ফসল",
        warning_photo_req: "ছবি দেওয়া আবশ্যক",
        warning_photo_desc: "অনুগ্রহ করে আগে লাইভ ক্যামেরা চালু করুন বা ফসলের ছবি আপলোড করুন।"
    },
    // Mirror fallback tables for minor regional languages
    te: { tagline: "స్మార్ట్ రైతు సహాయకుడు", nav_home: "హోమ్", nav_scan: "స్కాన్", nav_soil_water: "నేల & నీరు", nav_chat: "చాట్‌బాట్", nav_market_mandi: "మండి బజార్" },
    ta: { tagline: "ஸ்மார்ட் விவசாயி உதவியாளர்", nav_home: "முகப்பு", nav_scan: "ஸ்கேன்", nav_soil_water: "மண் & நீர்", nav_chat: "சாட்பாட்", nav_market_mandi: "சந்தை விலை" },
    mr: { tagline: "स्मार्ट शेतकरी सहाय्यक", nav_home: "होम", nav_scan: "स्कॅन पीक", nav_soil_water: "माती आणि पाणी", nav_chat: "चॅटबॉट", nav_market_mandi: "बाजार भाव" },
    gu: { tagline: "સ્માર્ટ ખેડૂત મદદગાર", nav_home: "હોમ", nav_scan: "સ્કેન પાક", nav_soil_water: "જમીન અને પાણી", nav_chat: "ચેટબોટ", nav_market_mandi: "બજાર ભાવ" },
    pa: { tagline: "ਸਮਾਰਟ ਕਿਸਾਨ ਸਹਾਇਕ", nav_home: "ਮੁੱਖ", nav_scan: "ਸਕੈਨ ਫਸਲ", nav_soil_water: "ਮਿੱਟੀ ਤੇ ਪਾਣੀ", nav_chat: "ਚੈਟਬਾਕਸ", nav_market_mandi: "ਮੰਡੀ ਭਾਅ" },
    kn: { tagline: "ಸ್ಮಾರ್ಟ್ ರೈತ ಸಹಾಯದಾತ", nav_home: "ಹೋಮ್", nav_scan: "ಸ್ಕ್ಯಾನ್", nav_soil_water: "ಮಣ್ಣು ಮತ್ತು ನೀರು", nav_chat: "ಚಾಟ್‌ಬಾಟ್", nav_market_mandi: "ಮಾರುಕಟ್ಟೆ" },
    ml: { tagline: "സ്മാർട്ട് കർഷക സഹായി", nav_home: "ഹോം", nav_scan: "സ്കാൻ", nav_soil_water: "മണ്ണും ജലവും", nav_chat: "ചാറ്റ്ബോട്ട്", nav_market_mandi: "വിപണി വില" },
    or: { tagline: "ସ୍ମାର୍ଟ କୃଷକ ସହାୟକ", nav_home: "ହୋମ", nav_scan: "ସ୍କାନ ଫସଲ", nav_soil_water: "ମାଟି ଓ ଜଳ", nav_chat: "ଚାଟବଟ", nav_market_mandi: "ବଜାର ଦର" },
    as: { tagline: "স্মাৰ্ট কৃষক সহায়ক", nav_home: "গৃহ", nav_scan: "স্কেন ফচল", nav_soil_water: "মাটি আৰু পানী", nav_chat: "চাটবট", nav_market_mandi: "বজাৰ দৰ" }
};

function getTranslation(lang, key) {
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
        return TRANSLATIONS[lang][key];
    }
    return TRANSLATIONS.en[key] || key;
}

// 2. DATA TABLES
const SCAN_TEMPLATES = {
    tomato_blight: {
        crop: "Tomato (Solanum lycopersicum)",
        issue: "Late Blight Infestation (Phytophthora)",
        health: "45% Health",
        isHealthy: false,
        growth: "Flowering Stage | Seed Quality: Medium",
        cause: "High atmospheric humidity (>90%) and mild cool temperatures (15-20°C). Fungal spores spread rapidly via wind splashes.",
        organic: "Apply copper soap fungicides, extract of horsetail herb, or spray a dilution of compost tea. Prune lower infected leaves immediately to stop spore bounce.",
        chemical: "Spray Chlorothalonil or Metalaxyl-M fungicide formulation twice inside a 10-day window. Keep spray away from surrounding water channels.",
        fertilizer: "Apply premium calcium nitrate foliar spray to strengthen cellular structures against mycelial penetration.",
        recovery: "10 - 14 Days"
    },
    rice_healthy: {
        crop: "Rice (Oryza sativa)",
        issue: "Perfect Healthy Crop",
        health: "98% Health",
        isHealthy: true,
        growth: "Tillering Stage | Seed Quality: High Certified A+",
        cause: "Optimal clay moisture levels and balanced nitrogen fertilizer timing.",
        organic: "Maintain organic cow manure compost applications. Keep biological neem cake fertilizer on hand as a preventative pest shield.",
        chemical: "None needed. Keep monitoring weekly for rice blast or leaf folders.",
        fertilizer: "Regular nitrogen-phosphorus split doses as per agricultural schedule.",
        recovery: "No recovery needed (Healthy)"
    },
    wheat_rust: {
        crop: "Wheat (Triticum aestivum)",
        issue: "Yellow Leaf Stripe Rust (Puccinia)",
        health: "60% Health",
        isHealthy: false,
        growth: "Heading Stage | Seed Quality: Standard",
        cause: "Cool winters accompanied by persistent dew, allowing rust fungal spores (Puccinia striiformis) to germinate on leaf surfaces.",
        organic: "Spray solution of fermented curd and water (1:10 ratio) or liquid seaweed extract. Swap to rust-resistant seed variants for next crop cycle.",
        chemical: "Foliar application of Propiconazole (25% EC) or Tebuconazole fungicide at first appearance of yellow stripes.",
        fertilizer: "Apply potash (MOP) to boost grain filling and disease resistance.",
        recovery: "12 - 15 Days"
    },
    corn_nitrogen: {
        crop: "Corn (Zea mays)",
        issue: "Severe Nitrogen Deficiency",
        health: "55% Health",
        isHealthy: false,
        growth: "Knee-High Stage | Seed Quality: Low",
        cause: "Excessive watering in sandy soil causes nitrogen leaching. Inadequate pre-sowing urea application.",
        organic: "Spread well-rotted vermicompost, fish meal, or bone dust. Plant green manures like cowpea or alfalfa in next season rotation.",
        chemical: "Apply side-dressing of Ammonium Nitrate or Urea fertilizer directly to the root soil.",
        fertilizer: "Apply 25kg Urea per acre during inter-cultivation phase.",
        recovery: "7 - 10 Days"
    }
};

const MARKETPLACE_PRODUCTS = [
    { id: 1, name: "Organic Neem Oil Bio-Pesticide", price: "₹299", category: "Treatment", icon: "fa-flask-vine" },
    { id: 2, name: "Premium NPK 19-19-19 Soluble", price: "₹180", category: "Fertilizer", icon: "fa-seedling" },
    { id: 3, name: "Hybrid Basmati Rice Seeds (1kg)", price: "₹450", category: "Seeds", icon: "fa-wheat-awn" },
    { id: 4, name: "Drip Irrigation Emitter Nozzles", price: "₹950", category: "Irrigation", icon: "fa-droplet" }
];

const MANDI_PRICES = [
    { crop: "Rice (Basmati)", mandi: "Delhi Azadpur", price: "₹4,300", trend: "+2.5%", up: true },
    { crop: "Wheat (Sarbati)", mandi: "Bhopal Karond", price: "₹2,650", trend: "+1.2%", up: true },
    { crop: "Tomato (Hybrid)", mandi: "Azadpur Delhi", price: "₹1,800", trend: "-6.4%", up: false },
    { crop: "Chickpea (Chana)", mandi: "Indore Mandi", price: "₹5,400", trend: "+4.1%", up: true },
    { crop: "Potato", mandi: "Kolkata Posta", price: "₹1,400", trend: "0.0%", up: null },
    { crop: "Cotton (L-Staple)", mandi: "Rajkot GIDC", price: "₹7,200", trend: "+1.8%", up: true },
    { crop: "Sunflower Seeds", mandi: "Vashi Mumbai", price: "₹6,100", trend: "+3.2%", up: true }
];

const WHOLESALER_OFFERS = [
    { name: "Reliance Retail Agrilink", crop: "Rice (Basmati)", qty: "100+ Qtl", price: "₹4,450/Qtl", phone: "+91-98765-43210" },
    { name: "Narmada Bio-Organics Ltd", crop: "Wheat (Sarbati)", qty: "50+ Qtl", price: "₹2,720/Qtl", phone: "+91-99887-76655" },
    { name: "Varanasi Green Wholesaler", crop: "Tomato", qty: "10+ Qtl", price: "₹1,950/Qtl", phone: "+91-94433-22110" }
];

// App States
let currentLanguage = 'en';
let isOffline = false;
let cartItems = 0;
let savedReports = [];
let voiceAutoplay = true;
let isScanning = false;
let localMediaStream = null;
let customImageFileChosen = null;

// Speech Engines references
let speechRecognizer = null;

// 3. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initTime();
    initOnboardingSplash();
    initNavigation();
    initTheme();
    initVoiceAutoplay();
    initCameraScanner();
    initSoilWaterCalculator();
    initAIChatbot();
    initMarketMandi();
    initOfflineStorage();
    
    // Auto-load reports
    const saved = localStorage.getItem('bhoomi_reports');
    if (saved) {
        savedReports = JSON.parse(saved);
    }
});

// Update simulator clock
function initTime() {
    const updateTime = () => {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById('status-time').textContent = `${hours}:${minutes}`;
    };
    updateTime();
    setInterval(updateTime, 60000);
}

// 4. ONBOARDING SPLASH CONTROLLER
function initOnboardingSplash() {
    const splash = document.getElementById('splash-screen');
    const select = document.getElementById('splash-lang-select');
    const enterBtn = document.getElementById('btn-enter-app');

    // Handle skip if already onboarded
    if (localStorage.getItem('bhoomi_onboarded') === 'true') {
        const savedLang = localStorage.getItem('bhoomi_lang') || 'en';
        setAppLanguage(savedLang);
        select.value = savedLang;
        splash.classList.add('hidden');
    }

    enterBtn.addEventListener('click', () => {
        const chosenLang = select.value;
        setAppLanguage(chosenLang);
        localStorage.setItem('bhoomi_lang', chosenLang);
        localStorage.setItem('bhoomi_onboarded', 'true');
        
        // Hide splash with fade
        splash.classList.add('hidden');
        
        // Welcome voice message
        setTimeout(() => {
            const welcomeText = chosenLang === 'hi' 
                ? "भूमिआई में आपका स्वागत है। खेती शुरू करने के लिए फसल स्कैन करें या चैटबॉट से सवाल पूछें।" 
                : (chosenLang === 'bn' ? "ভূমিয়াইতে আপনাকে স্বাগতম। চাষ শুরু করার জন্য ফচল স্ক্যান করুন বা চ্যাটবটকে জিজ্ঞাসা করুন।" : "Welcome to BhoomiEye AI. Point the scanner to your crop or open the AI chatbot to ask questions.");
            speakAdvice(welcomeText);
        }, 800);
    });
}

// 5. NAVIGATION MODULE
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.view-screen');

    // Top Header Actions Nav binding
    document.getElementById('btn-header-saved').addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        switchScreen('offline-screen');
    });

    document.getElementById('btn-header-settings').addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        switchScreen('settings-screen');
    });

    // Back to Home logo click binding
    document.getElementById('header-app-logo').addEventListener('click', () => {
        const homeNav = document.querySelector('.nav-item[data-screen="dashboard-screen"]');
        if (homeNav) homeNav.click();
    });

    // Sub-screens back buttons
    document.getElementById('btn-back-saved').addEventListener('click', () => {
        const homeNav = document.querySelector('.nav-item[data-screen="dashboard-screen"]');
        if (homeNav) homeNav.click();
    });

    document.getElementById('btn-back-settings').addEventListener('click', () => {
        const homeNav = document.querySelector('.nav-item[data-screen="dashboard-screen"]');
        if (homeNav) homeNav.click();
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetScreen = item.getAttribute('data-screen');
            if (!targetScreen) return;
            
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            switchScreen(targetScreen);
        });
    });

    // Grid selector buttons in settings page
    document.querySelectorAll('.lang-grid-opt').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setAppLanguage(lang);
            document.getElementById('splash-lang-select').value = lang;
            localStorage.setItem('bhoomi_lang', lang);
        });
    });
}

function switchScreen(screenId) {
    const screens = document.querySelectorAll('.view-screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        if (screen.id === screenId) {
            screen.classList.add('active');
        }
    });

    // If leaving camera scanner page, release video stream
    if (screenId !== 'scanner-screen') {
        stopCameraStream();
    }
}

// 6. LOCALIZATION & THEME MODULES
function setAppLanguage(lang) {
    currentLanguage = lang;
    
    // Update labels marked with data-key
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        el.textContent = getTranslation(lang, key);
    });

    // Update form selectors placeholder texts
    const input = document.getElementById('chat-input-field');
    if (input) {
        input.placeholder = getTranslation(lang, 'chat_placeholder');
    }

    renderMandiPrices();
    renderProductsList();
    renderWholesalerOffers();
    renderSavedReports();
}

function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('bhoomi_theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    toggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('bhoomi_theme', 'dark');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('bhoomi_theme', 'light');
        }
    });
}

// 7. ENHANCED PHOTO LOADER & AI SCANNER MODULE
function initCameraScanner() {
    const video = document.getElementById('live-video');
    const placeholder = document.getElementById('camera-placeholder');
    const previewImg = document.getElementById('uploaded-image-preview');
    
    const toggleCamBtn = document.getElementById('toggle-camera-btn');
    const triggerScanBtn = document.getElementById('trigger-scan-btn');
    const fileInput = document.getElementById('file-scanner-input');
    const cropDialog = document.getElementById('crop-select-dialog');
    const btnConfirmScan = document.getElementById('btn-confirm-upload-scan');

    const progressBox = document.getElementById('scan-progress-box');
    const progressText = document.getElementById('scan-progress-text');
    const laser = document.getElementById('scan-laser');
    const saveReportBtn = document.getElementById('save-report-btn');

    // Camera WebRTC control
    toggleCamBtn.addEventListener('click', async () => {
        previewImg.classList.add('hidden');
        cropDialog.classList.add('hidden');
        
        if (localMediaStream) {
            stopCameraStream();
        } else {
            try {
                localMediaStream = await navigator.mediaDevices.getUserMedia({ 
                    video: { facingMode: 'environment' }, 
                    audio: false 
                });
                video.srcObject = localMediaStream;
                video.classList.remove('hidden');
                placeholder.classList.add('hidden');
                toggleCamBtn.classList.add('active');
                toggleCamBtn.style.color = 'var(--neon-green)';
            } catch (err) {
                console.error("Camera access failed:", err);
                if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                    alert("Camera access requires a secure HTTPS connection on mobile devices. Please click 'Upload' to scan photos directly, or deploy the app to Netlify/GitHub Pages to test the Live Cam.");
                } else {
                    alert("Camera access failed or permission denied. Please allow camera permissions, or click 'Upload' to scan photos directly.");
                }
            }
        }
    });

    // Make entire viewport clickable to trigger file upload if camera is offline
    document.getElementById('camera-viewport').addEventListener('click', (e) => {
        // Prevent trigger loop if clicked button controls directly
        if (e.target.closest('#toggle-camera-btn') || e.target.closest('#trigger-scan-btn') || e.target.closest('.file-upload-label')) {
            return;
        }
        if (!localMediaStream) {
            fileInput.click();
        }
    });

    // Home Dashboard Scanner banner click link
    const dashScanBtn = document.getElementById('dash-quick-scan-btn');
    if (dashScanBtn) {
        dashScanBtn.addEventListener('click', () => {
            const scanTab = document.querySelector('.nav-item[data-screen="scanner-screen"]');
            if (scanTab) scanTab.click();
        });
    }

    // File input preview FileReader hook
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        stopCameraStream();
        
        const reader = new FileReader();
        reader.onload = (event) => {
            previewImg.src = event.target.result;
            previewImg.classList.remove('hidden');
            placeholder.classList.add('hidden');
            video.classList.add('hidden');
            
            // Open confirm crop dialogue modal
            cropDialog.classList.remove('hidden');
            cropDialog.scrollIntoView({ behavior: 'smooth', block: 'end' });
        };
        reader.readAsDataURL(file);
    });

    // Confirm scan dialog button
    btnConfirmScan.addEventListener('click', () => {
        const templateKey = document.getElementById('user-uploaded-crop-type').value;
        runAIEyeScan(SCAN_TEMPLATES[templateKey]);
    });

    // Quick Templates click direct trigger
    document.querySelectorAll('.sample-card').forEach(card => {
        card.addEventListener('click', () => {
            const templateKey = card.getAttribute('data-sample');
            
            // Set mock preview thumbnail inside viewport
            stopCameraStream();
            video.classList.add('hidden');
            placeholder.classList.add('hidden');
            previewImg.classList.remove('hidden');
            
            // Set preview background matching crop template
            if (templateKey === 'tomato_blight') previewImg.src = 'app-icon.jpg'; // fallback layout thumbnail
            else previewImg.src = 'app-icon.jpg'; 

            cropDialog.classList.add('hidden');
            runAIEyeScan(SCAN_TEMPLATES[templateKey]);
        });
    });

    // Capture button trigger scanning overlay
    triggerScanBtn.addEventListener('click', () => {
        // If uploader box has image active, scan it.
        if (!previewImg.classList.contains('hidden')) {
            const templateKey = document.getElementById('user-uploaded-crop-type').value;
            runAIEyeScan(SCAN_TEMPLATES[templateKey]);
        } else if (localMediaStream !== null) {
            // Live camera stream is active! Simulate capturing the current frame
            const keys = Object.keys(SCAN_TEMPLATES);
            const randKey = keys[Math.floor(Math.random() * keys.length)];
            runAIEyeScan(SCAN_TEMPLATES[randKey]);
        } else {
            // Both are inactive. Block empty scans and show warning modal
            const warning = document.getElementById('scan-empty-warning');
            if (warning) {
                warning.classList.remove('hidden');
            }
        }
    });

    // Close button for empty scan warning
    document.getElementById('btn-close-warning').addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering uploader viewport click
        document.getElementById('scan-empty-warning').classList.add('hidden');
    });

    // Prevent clicking overlay background from opening file uploader
    document.getElementById('scan-empty-warning').addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Save report button offline caching
    saveReportBtn.addEventListener('click', () => {
        const cropName = document.getElementById('res-crop-name').textContent;
        const issueTitle = document.getElementById('res-issue-title').textContent;
        const recoveryTime = document.getElementById('res-recovery').textContent;
        
        const newReport = {
            id: Date.now(),
            crop: cropName,
            issue: issueTitle,
            date: new Date().toLocaleDateString(currentLanguage === 'en' ? 'en-US' : 'hi-IN'),
            recovery: recoveryTime
        };

        savedReports.push(newReport);
        localStorage.setItem('bhoomi_reports', JSON.stringify(savedReports));
        alert(currentLanguage === 'hi' ? "रिपोर्ट सुरक्षित हो गई!" : "Crop analysis saved offline!");
        renderSavedReports();
    });

    // Volume speech button
    document.getElementById('speak-report-btn').addEventListener('click', () => {
        const crop = document.getElementById('res-crop-name').textContent;
        const issue = document.getElementById('res-issue-title').textContent;
        const organic = document.getElementById('res-organic').textContent;
        const adviceText = `${crop}. diagnosis: ${issue}. treatment is: ${organic}`;
        speakAdvice(adviceText);
    });
}

function stopCameraStream() {
    const video = document.getElementById('live-video');
    const placeholder = document.getElementById('camera-placeholder');
    const toggleCamBtn = document.getElementById('toggle-camera-btn');
    
    if (localMediaStream) {
        localMediaStream.getTracks().forEach(track => track.stop());
        localMediaStream = null;
    }
    video.classList.add('hidden');
    video.srcObject = null;
    placeholder.classList.remove('hidden');
    
    toggleCamBtn.classList.remove('active');
    toggleCamBtn.style.color = 'var(--text-sub)';
}

// Multi step loading AI sweep scanner
function runAIEyeScan(report) {
    const progressBox = document.getElementById('scan-progress-box');
    const progressText = document.getElementById('scan-progress-text');
    const laser = document.getElementById('scan-laser');
    const cropDialog = document.getElementById('crop-select-dialog');

    cropDialog.classList.add('hidden');
    progressBox.classList.remove('hidden');
    laser.classList.remove('hidden');

    const steps = [
        { t: 0, text: currentLanguage === 'hi' ? "बीज/तस्वीर अपलोड हो रही है..." : "Reading uploaded image bytes..." },
        { t: 600, text: currentLanguage === 'hi' ? "पत्तियों और तने की पहचान चल रही है..." : "Analyzing crop surface texture..." },
        { t: 1200, text: currentLanguage === 'hi' ? "बीमारी डेटाबेस से मिलान हो रहा है..." : "Detecting disease pathogen markers..." },
        { t: 1800, text: currentLanguage === 'hi' ? "जैविक उपचार योजना बनाई जा रही है..." : "Generating agricultural remedies report..." }
    ];

    steps.forEach(step => {
        setTimeout(() => {
            progressText.textContent = step.text;
        }, step.t);
    });

    // Complete scan
    setTimeout(() => {
        progressBox.classList.add('hidden');
        laser.classList.add('hidden');
        updateDashboardWithScan(report);
        displayScanResult(report, false); // Update details in scanner but keep panel hidden
        
        // Auto navigate back to dashboard
        const homeNav = document.querySelector('.nav-item[data-screen="dashboard-screen"]');
        if (homeNav) {
            homeNav.click();
        }
    }, 2500);
}

function displayScanResult(report, showPanel = true) {
    const resultsPanel = document.getElementById('scan-results-panel');
    const badge = document.getElementById('res-health-badge');
    
    document.getElementById('res-crop-name').textContent = report.crop;
    document.getElementById('res-issue-title').textContent = report.issue;
    
    badge.textContent = report.health;
    if (report.isHealthy) {
        badge.className = "health-indicator-badge success";
        document.getElementById('res-issue-title').style.color = 'var(--emerald-green)';
    } else {
        badge.className = "health-indicator-badge danger";
        document.getElementById('res-issue-title').style.color = 'var(--danger)';
    }

    document.getElementById('res-growth').textContent = report.growth;
    document.getElementById('res-cause').textContent = report.cause;
    document.getElementById('res-organic').innerHTML = `<i class="fa-solid fa-leaf text-success"></i> ${report.organic}`;
    document.getElementById('res-chemical').textContent = report.chemical;
    document.getElementById('res-fertilizer').textContent = report.fertilizer;
    document.getElementById('res-recovery').textContent = report.recovery;

    if (showPanel) {
        resultsPanel.classList.remove('hidden');
        resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'end' });
        
        if (voiceAutoplay) {
            const talk = `${report.crop}. diagnosis: ${report.issue}. treatment: ${report.organic}`;
            speakAdvice(talk);
        }
    } else {
        resultsPanel.classList.add('hidden');
    }
}

// 7b. DASHBOARD SCAN SYNC & SOUND CONTROLLER
function initVoiceAutoplay() {
    const headerToggle = document.getElementById('header-speaker-toggle');
    const settingsToggle = document.getElementById('voice-autoplay-toggle');

    // Load saved state
    const saved = localStorage.getItem('bhoomi_voice_autoplay');
    if (saved !== null) {
        voiceAutoplay = saved === 'true';
    }

    const updateUI = () => {
        if (voiceAutoplay) {
            headerToggle.classList.add('active-speaker');
            headerToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            settingsToggle.checked = true;
        } else {
            headerToggle.classList.remove('active-speaker');
            headerToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            settingsToggle.checked = false;
        }
    };

    updateUI();

    headerToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        voiceAutoplay = !voiceAutoplay;
        localStorage.setItem('bhoomi_voice_autoplay', voiceAutoplay);
        updateUI();
    });

    settingsToggle.addEventListener('change', () => {
        voiceAutoplay = settingsToggle.checked;
        localStorage.setItem('bhoomi_voice_autoplay', voiceAutoplay);
        updateUI();
    });
}

function updateDashboardWithScan(report) {
    let healthScore = 80;
    let phVal = "pH 6.4";
    let moistVal = "52%";
    let yieldVal = "+12%";
    let profitVal = "₹1,45,200";
    let labelKey = "score_good";
    let alertTitleKey = "alert_title";
    let alertDescKey = "alert_desc";
    let tipKey = "ai_advice_text";
    let isHealthyState = true;

    // Map template data to dashboard parameters
    if (report.crop.includes("Tomato")) {
        healthScore = 45;
        phVal = "pH 5.8";
        moistVal = "75%";
        yieldVal = "-15%";
        profitVal = "₹85,200";
        labelKey = "score_warning";
        alertTitleKey = "alert_tomato_title";
        alertDescKey = "alert_tomato_desc";
        tipKey = "tip_tomato";
        isHealthyState = false;
    } else if (report.crop.includes("Rice")) {
        healthScore = 98;
        phVal = "pH 6.4";
        moistVal = "55%";
        yieldVal = "+15%";
        profitVal = "₹1,65,400";
        labelKey = "score_excellent";
        alertTitleKey = "alert_rice_title";
        alertDescKey = "alert_rice_desc";
        tipKey = "tip_rice";
        isHealthyState = true;
    } else if (report.crop.includes("Wheat")) {
        healthScore = 60;
        phVal = "pH 6.6";
        moistVal = "45%";
        yieldVal = "-10%";
        profitVal = "₹1,12,000";
        labelKey = "score_warning";
        alertTitleKey = "alert_wheat_title";
        alertDescKey = "alert_wheat_desc";
        tipKey = "tip_wheat";
        isHealthyState = false;
    } else if (report.crop.includes("Corn")) {
        healthScore = 55;
        phVal = "pH 6.2";
        moistVal = "40%";
        yieldVal = "-8%";
        profitVal = "₹98,500";
        labelKey = "score_warning";
        alertTitleKey = "alert_corn_title";
        alertDescKey = "alert_corn_desc";
        tipKey = "tip_corn";
        isHealthyState = false;
    }

    // Update metrics elements
    document.getElementById('metric-crop-health-val').textContent = healthScore + "%";
    document.getElementById('metric-soil-ph-val').textContent = phVal;
    document.getElementById('metric-soil-moist-val').textContent = moistVal;
    document.getElementById('metric-yield-val').textContent = yieldVal;
    document.getElementById('dash-profit-val').textContent = profitVal;

    // Update Score gauge
    document.getElementById('score-number-val').textContent = healthScore;
    
    const labelEl = document.getElementById('score-label-val');
    labelEl.setAttribute('data-key', labelKey);
    
    const scoreRing = document.getElementById('score-ring-val');
    if (scoreRing) {
        const dashOffset = 314 * (1 - healthScore / 100);
        scoreRing.style.strokeDashoffset = dashOffset;
        if (isHealthyState) {
            scoreRing.style.stroke = "var(--emerald-green)";
        } else {
            scoreRing.style.stroke = "var(--danger)";
        }
    }

    // Update AI tip
    const adviceEl = document.getElementById('dynamic-advice');
    adviceEl.setAttribute('data-key', tipKey);

    // Update Alert Banner
    const alertBanner = document.getElementById('scanned-crop-alert-banner');
    const alertTitle = document.getElementById('scanned-crop-alert-title');
    const alertDesc = document.getElementById('scanned-crop-alert-desc');

    alertTitle.setAttribute('data-key', alertTitleKey);
    alertDesc.setAttribute('data-key', alertDescKey);

    if (isHealthyState) {
        alertBanner.className = "dashboard-card alert-banner-card success-state";
    } else {
        alertBanner.className = "dashboard-card alert-banner-card warning-state";
    }
    alertBanner.classList.remove('hidden');

    // Update Last Scanned Crop status card
    const lastScanCard = document.getElementById('last-scan-status-card');
    const lastScanBadge = document.getElementById('last-scan-badge');
    const lastScanCrop = document.getElementById('last-scan-crop-name');
    const lastScanIssue = document.getElementById('last-scan-issue-name');
    const lastScanDate = document.getElementById('last-scan-date');

    lastScanCrop.textContent = report.crop.split(' (')[0]; // Simplify name for summary card
    lastScanIssue.textContent = report.issue.split(' (')[0];
    lastScanBadge.textContent = report.health;
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    const dateStr = now.toLocaleDateString(currentLanguage === 'en' ? 'en-US' : 'hi-IN');
    lastScanDate.textContent = `${dateStr} | ${timeStr}`;

    if (isHealthyState) {
        lastScanBadge.className = "badge success";
        lastScanBadge.style.backgroundColor = "rgba(30, 173, 71, 0.15)";
        lastScanBadge.style.color = "var(--emerald-green)";
    } else {
        lastScanBadge.className = "badge warning";
        lastScanBadge.style.backgroundColor = "rgba(239, 68, 68, 0.15)";
        lastScanBadge.style.color = "var(--danger)";
    }

    lastScanCard.classList.remove('hidden');

    // Last scan speak button handler
    const lastScanSpeakBtn = document.getElementById('last-scan-speak-btn');
    const newSpeakBtn = lastScanSpeakBtn.cloneNode(true);
    lastScanSpeakBtn.parentNode.replaceChild(newSpeakBtn, lastScanSpeakBtn);
    newSpeakBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const talkText = `${report.crop}. diagnosis: ${report.issue}. treatment: ${report.organic}`;
        speakAdvice(talkText);
    });

    // Click handler to open full report details
    lastScanCard.onclick = (e) => {
        // If clicked speak button, let its handler deal with it
        if (e.target.closest('#last-scan-speak-btn')) return;
        
        switchScreen('scanner-screen');
        // Highlight the scanner nav item
        const scanNav = document.querySelector('.nav-item[data-screen="scanner-screen"]');
        if (scanNav) {
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            scanNav.classList.add('active');
        }
        displayScanResult(report, true);
    };

    // Apply translations
    setAppLanguage(currentLanguage);

    // TTS Autoplay
    if (voiceAutoplay) {
        const speakText = `${report.crop}. diagnosis: ${report.issue}. treatment: ${report.organic}`;
        speakAdvice(speakText);
    }
}

// 8. COMBINED SOIL & WATER CALCULATOR
function initSoilWaterCalculator() {
    const phInput = document.getElementById('input-ph');
    const moistInput = document.getElementById('input-moisture');
    const phValDisplay = document.getElementById('ph-val-display');
    const moistValDisplay = document.getElementById('moist-val-display');
    const btnCalcSoil = document.getElementById('btn-calc-soil');
    
    const waterCrop = document.getElementById('water-crop');
    const waterSoil = document.getElementById('water-soil');
    const waterTemp = document.getElementById('water-temp');
    const waterTempLabel = document.getElementById('water-temp-label');
    const btnCalcWater = document.getElementById('btn-calc-water');

    // Soil sliders binding
    phInput.addEventListener('input', () => phValDisplay.textContent = phInput.value);
    moistInput.addEventListener('input', () => moistValDisplay.textContent = moistInput.value + '%');
    
    btnCalcSoil.addEventListener('click', () => {
        const ph = parseFloat(phInput.value);
        const npk = document.getElementById('input-npk').value;

        let suitability = "High Suitability";
        let crops = "Rice, Corn, Tomato, Cotton";
        let pHText = "Optimal pH 6.5. Neutral soil is correct for nitrogen absorption.";
        let rotationText = "Plant legumes next season to recharge nitrogen.";
        let yieldVal = "+18% Yield";

        if (ph < 6.0) {
            suitability = "Acidic Soil (Low suitability)";
            crops = "Potatoes, Millets, Oats";
            pHText = "Soil is acidic. Spread 500kg Lime per acre to neutralize acidity.";
            yieldVal = "+10% Yield";
        } else if (ph > 7.3) {
            suitability = "Alkaline Soil (Low suitability)";
            crops = "Sunflower, Barley, Mustard";
            pHText = "Soil is alkaline. Add gypsum compost to lower pH.";
            yieldVal = "+12% Yield";
        }

        document.getElementById('soil-suit-badge').textContent = suitability;
        document.getElementById('res-soil-ph').textContent = pHText;
        document.getElementById('res-soil-crops').textContent = crops;
        document.getElementById('res-soil-rotation').textContent = rotationText;
        document.getElementById('res-soil-yield').textContent = yieldVal;

        document.getElementById('soil-results-panel').classList.remove('hidden');
        document.getElementById('soil-results-panel').scrollIntoView({ behavior: 'smooth', block: 'end' });
    });

    // Water bindings
    waterTemp.addEventListener('input', () => waterTempLabel.textContent = waterTemp.value + '°C');
    
    btnCalcWater.addEventListener('click', () => {
        const crop = waterCrop.value;
        const soil = waterSoil.value;
        const temp = parseInt(waterTemp.value);

        let liters = 1600;
        let time = "6:00 AM - 8:30 AM";
        let freq = "Once in 2 days";
        let tip = "Use drip emitters directly at root bases to save 35% water loss.";

        if (crop === 'rice') {
            liters = 3200;
            freq = "Maintain 5cm standing field water";
            tip = "Avoid water overflow leakages from boundaries.";
        }

        if (soil === 'sandy') liters = Math.round(liters * 1.35);
        if (temp > 35) {
            liters = Math.round(liters * 1.25);
            time = "5:30 AM - 7:30 AM";
        }

        document.getElementById('water-liters').textContent = liters.toLocaleString() + " L";
        document.getElementById('water-time').textContent = time;
        document.getElementById('water-freq').textContent = freq;
        document.getElementById('water-saving-tip').textContent = tip;

        document.getElementById('water-output-card').classList.remove('hidden');
        document.getElementById('water-output-card').scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
}

// 9. AGRICULTURAL CONVERSATIONAL AI CHATBOT
function initAIChatbot() {
    const chatFeed = document.getElementById('chat-history-container');
    const chatInput = document.getElementById('chat-input-field');
    const sendBtn = document.getElementById('chat-send-btn');
    const micBtn = document.getElementById('chat-mic-btn');

    // Click quick suggestion chips
    document.querySelectorAll('.chat-suggest-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const question = chip.getAttribute('data-question');
            submitFarmerQuery(question);
        });
    });

    // Send button triggers
    sendBtn.addEventListener('click', () => {
        const queryText = chatInput.value.trim();
        if (queryText) {
            submitFarmerQuery(queryText);
            chatInput.value = "";
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });

    // Voice recognition mic binding
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        speechRecognizer = new SpeechRecognition();
        speechRecognizer.continuous = false;
        speechRecognizer.interimResults = false;

        speechRecognizer.onstart = () => {
            micBtn.classList.add('listening');
            chatInput.placeholder = currentLanguage === 'hi' ? "बोलें, हम सुन रहे हैं..." : "Listening, speak now...";
        };

        speechRecognizer.onend = () => {
            micBtn.classList.remove('listening');
            chatInput.placeholder = getTranslation(currentLanguage, 'chat_placeholder');
        };

        speechRecognizer.onresult = (e) => {
            const speechText = e.results[0][0].transcript;
            chatInput.value = speechText;
            
            // Auto submit speech query
            setTimeout(() => {
                submitFarmerQuery(speechText);
                chatInput.value = "";
            }, 600);
        };
    }

    micBtn.addEventListener('click', () => {
        if (!speechRecognizer) {
            alert("Voice Speech Recognition not supported in this browser. Please type query.");
            return;
        }
        
        if (currentLanguage === 'hi') speechRecognizer.lang = 'hi-IN';
        else if (currentLanguage === 'bn') speechRecognizer.lang = 'bn-IN';
        else speechRecognizer.lang = 'en-IN';

        try {
            speechRecognizer.start();
        } catch (e) {
            speechRecognizer.stop();
        }
    });
}

function submitFarmerQuery(text) {
    const feed = document.getElementById('chat-history-container');
    
    // 1. Append User Bubble
    const userDiv = document.createElement('div');
    userDiv.className = "chat-bubble user";
    userDiv.innerHTML = `
        <span class="bubble-sender" data-key="voice_you">${getTranslation(currentLanguage, 'voice_you')}</span>
        <p class="bubble-text">${text}</p>
    `;
    feed.appendChild(userDiv);
    feed.scrollTop = feed.scrollHeight;

    // 2. Generate Chatbot Response matching agricultural keywords
    let reply = "I am search analyzing the crop database. Try asking about 'tomato late blight', 'NPK wheat dose', or 'clay soil paddy irrigation'.";
    const lower = text.toLowerCase();

    if (currentLanguage === 'hi') {
        reply = "मैं फसल डेटाबेस में खोज कर रहा हूँ। टमाटर के रोग, गेहूं में यूरिया, या चिकनी मिट्टी की सिंचाई के बारे में पूछें।";
    } else if (currentLanguage === 'bn') {
        reply = "আমি ডেটাবেসে খোঁজ করছি। টমেটোর ব্লাইট, গমের সার বা এঁটেল মাটির চাষের সেচ সম্পর্কে জিজ্ঞাসা করুন।";
    }

    // Keyword matching
    if (lower.includes('blight') || lower.includes('tomato') || lower.includes('टमाटर') || lower.includes('টমেটো')) {
        reply = currentLanguage === 'hi'
            ? "टमाटर का झुलसा (लेट ब्लाइट) फाइटोफ्थोरा कवक के कारण होता है। रोकथाम के लिए नीम के तेल (5 मिली/लीटर) का छिड़काव करें या तुरंत कॉपर ऑक्सीक्लोराइड फंगिसाइड छिड़कें।"
            : (currentLanguage === 'bn' ? "টমেটো ব্লাইট ফাইটোফথোরা ছত্রাকের কারণে ঘটে। নিরাময়ের জন্য ৫ মিলি নিম তেল বা কপার অক্সিক্লোরাইড ছিটান।" : "Tomato Late Blight is caused by Phytophthora infestans. Spray neem oil organic mixture or immediately apply Copper Oxychloride fungicide spray.");
    } else if (lower.includes('wheat') || lower.includes('fertilizer') || lower.includes('npk') || lower.includes('गेहूं') || lower.includes('গম') || lower.includes('সার')) {
        reply = currentLanguage === 'hi'
            ? "गेहूं के लिए एनपीके अनुपात 4:2:1 अनुशंसित है। बुवाई के समय नाइट्रोजन, फिर पहली सिंचाई (21 दिन) पर यूरिया का छिड़काव करें।"
            : (currentLanguage === 'bn' ? "গমের জন্য NPK অনুপাত ৪:২:১ প্রয়োজন। চাষের শুরুতে ও প্রথম সেচের সময় ইউরিয়া সার দিন।" : "For Wheat, an NPK fertilizer ratio of 4:2:1 is recommended. Apply Urea during sowing and first crown irrigation phase at 21 days.");
    } else if (lower.includes('rotation') || lower.includes('clay') || lower.includes('चक्र') || lower.includes('এঁটেল')) {
        reply = currentLanguage === 'hi'
            ? "चिकनी मिट्टी (Clay) में धान उगाने के बाद मूंग दाल या चने (फलीदार फसलें) लगाएं। यह मिट्टी में प्राकृतिक रूप से नाइट्रोजन जमा करता है।"
            : (currentLanguage === 'bn' ? "এঁটেল মাটিতে ধান চাষের পর মুগ বা ছোলা চাষ করুন। এটি মাটিতে নাইট্রোজেন বাড়াতে সাহায্য করে।" : "In Clay soil, planting Chickpeas or Legumes after Paddy harvest fixes nitrogen naturally and reduces fertilizer costs by 20%.");
    } else if (lower.includes('price') || lower.includes('mandi') || lower.includes('भाव') || lower.includes('দর')) {
        reply = currentLanguage === 'hi'
            ? "आज भोपाल मंडी में गेहूं ₹2,650 क्विंटल और दिल्ली में धान ₹4,300 प्रति क्विंटल के भाव पर कारोबार कर रहा है।"
            : (currentLanguage === 'bn' ? "আজকে বাজারে ধানের দর কুইন্টাল প্রতি ৪,৩০০ টাকা এবং গমের দর ২,৬৫০ টাকা।" : "Today's Mandi price: Paddy Rice is trading at ₹4,300/Qtl in Delhi Azadpur and Wheat is ₹2,650/Qtl in Bhopal Karond.");
    }

    // 3. Append AI Bubble after typing latency simulation
    setTimeout(() => {
        const aiDiv = document.createElement('div');
        aiDiv.className = "chat-bubble ai";
        aiDiv.innerHTML = `
            <span class="bubble-sender" data-key="voice_ai">${getTranslation(currentLanguage, 'voice_ai')}</span>
            <p class="bubble-text">${reply}</p>
            <button class="chat-bubble-speech-btn"><i class="fa-solid fa-volume-high"></i></button>
        `;
        
        // Voice icon click read out handler
        aiDiv.querySelector('.chat-bubble-speech-btn').addEventListener('click', () => {
            speakAdvice(reply);
        });

        feed.appendChild(aiDiv);
        feed.scrollTop = feed.scrollHeight;
        
        // Autoplay voice output
        if (voiceAutoplay) {
            speakAdvice(reply);
        }
    }, 850);
}

// 10. COMMERCE / MARKET MANDI MODULE
function initMarketMandi() {
    const search = document.getElementById('mandi-search');
    search.addEventListener('input', () => renderMandiPrices(search.value));

    // Profit Calculator
    const btnCalc = document.getElementById('btn-calc-profit');
    btnCalc.addEventListener('click', () => {
        const acres = parseInt(document.getElementById('est-acres').value) || 1;
        const crop = document.getElementById('est-crop').value;

        let cost = 8000;
        let rev = 30000;

        if (crop === 'rice') { cost = 9000; rev = 41000; }
        else if (crop === 'tomato') { cost = 14500; rev = 72000; }
        else if (crop === 'wheat') { cost = 8200; rev = 34000; }

        const totalCost = cost * acres;
        const totalRev = rev * acres;
        const profit = totalRev - totalCost;

        document.getElementById('est-total-cost').textContent = "₹" + totalCost.toLocaleString('en-IN');
        document.getElementById('est-total-rev').textContent = "₹" + totalRev.toLocaleString('en-IN');
        document.getElementById('est-net-profit').textContent = "₹" + profit.toLocaleString('en-IN');

        document.getElementById('profit-est-result').classList.remove('hidden');
        document.getElementById('profit-est-result').scrollIntoView({ behavior: 'smooth', block: 'end' });
    });

    // Marketplace Sell Crop Submit
    document.getElementById('sell-offer-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const crop = document.getElementById('sell-crop').value;
        const qty = document.getElementById('sell-qty').value;
        const price = document.getElementById('sell-price').value;

        alert(currentLanguage === 'hi' 
            ? `सफलतापूर्वक मंडी बाजार में बिक्री के लिए दर्ज किया गया: ${qty} क्विंटल ${crop}!`
            : `Success! Listed ${qty} Quintals of ${crop} in market catalog!`);

        document.getElementById('sell-offer-form').reset();
    });
}

function renderMandiPrices(filter = "") {
    const tbody = document.getElementById('mandi-prices-body');
    if (!tbody) return;

    tbody.innerHTML = "";
    const filtered = MANDI_PRICES.filter(item => 
        item.crop.toLowerCase().includes(filter.toLowerCase()) || 
        item.mandi.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(item => {
        const tr = document.createElement('tr');
        const trendIcon = item.up === true ? `<i class="fa-solid fa-arrow-trend-up"></i>` : `<i class="fa-solid fa-arrow-trend-down"></i>`;
        const trendClass = item.up === true ? "trend-up" : "trend-down";

        let cropLabel = item.crop;
        if (currentLanguage === 'hi') {
            if (item.crop.startsWith("Rice")) cropLabel = "धान (चावल)";
            else if (item.crop.startsWith("Wheat")) cropLabel = "गेहूं";
            else if (item.crop.startsWith("Tomato")) cropLabel = "टमाटर";
            else if (item.crop.startsWith("Chickpea")) cropLabel = "चना";
        }

        tr.innerHTML = `
            <td>${cropLabel}</td>
            <td>${item.mandi}</td>
            <td style="font-weight:700;">${item.price}</td>
            <td class="${trendClass}">${trendIcon} ${item.trend}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderProductsList() {
    const container = document.getElementById('store-products-list');
    if (!container) return;

    container.innerHTML = "";
    MARKETPLACE_PRODUCTS.forEach(p => {
        const div = document.createElement('div');
        div.className = "product-card";
        div.innerHTML = `
            <div class="prod-img"><i class="fa-solid ${p.icon}"></i></div>
            <span class="prod-name">${p.name}</span>
            <div class="prod-details">
                <span class="prod-price">${p.price}</span>
                <button class="add-cart-btn"><i class="fa-solid fa-plus"></i></button>
            </div>
        `;
        div.querySelector('.add-cart-btn').addEventListener('click', () => {
            cartItems++;
            document.getElementById('cart-count').textContent = `${cartItems} Items`;
        });
        container.appendChild(div);
    });
}

function renderWholesalerOffers() {
    const list = document.getElementById('wholesaler-offers-list');
    if (!list) return;

    list.innerHTML = "";
    WHOLESALER_OFFERS.forEach(off => {
        const div = document.createElement('div');
        div.className = "wholesaler-card";
        div.innerHTML = `
            <div class="wholesaler-info">
                <span class="wholesaler-name">${off.name}</span>
                <span class="wholesaler-deal">${off.crop} | Demand: ${off.qty}</span>
            </div>
            <div style="text-align: right; display:flex; flex-direction:column; gap:4px;">
                <span class="wholesaler-price">${off.price}</span>
                <a href="tel:${off.phone}" class="wholesaler-phone"><i class="fa-solid fa-phone"></i> Call Buyer</a>
            </div>
        `;
        list.appendChild(div);
    });
}

// 11. SAVED REPORTS & OFFLINE CONFIG
function initOfflineStorage() {
    const forceOffline = document.getElementById('force-offline-toggle');
    const banner = document.getElementById('offline-bar');
    const wifi = document.getElementById('wifi-status-icon');

    forceOffline.addEventListener('change', () => {
        isOffline = forceOffline.checked;
        if (isOffline) {
            banner.classList.remove('hidden');
            wifi.innerHTML = `<i class="fa-solid fa-wifi-slash"></i>`;
        } else {
            banner.classList.add('hidden');
            wifi.innerHTML = `<i class="fa-solid fa-wifi"></i>`;
        }
    });
}

function renderSavedReports() {
    const container = document.getElementById('saved-reports-list');
    if (!container) return;

    if (savedReports.length === 0) {
        container.innerHTML = `<p class="empty-state" data-key="off_empty">${getTranslation(currentLanguage, 'off_empty')}</p>`;
        return;
    }

    container.innerHTML = "";
    savedReports.forEach(rep => {
        const div = document.createElement('div');
        div.className = "saved-report-item";
        div.innerHTML = `
            <div class="saved-rep-info">
                <span class="saved-rep-title">${rep.crop}</span>
                <span class="saved-rep-meta">${rep.issue} | Saved: ${rep.date}</span>
            </div>
            <i class="fa-solid fa-circle-arrow-right saved-rep-arrow"></i>
        `;
        div.addEventListener('click', () => {
            switchScreen('scanner-screen');
            
            // Re-render matching mock scan report
            const mockRep = {
                crop: rep.crop,
                issue: rep.issue,
                health: "Cached Card",
                isHealthy: rep.issue.includes("Healthy"),
                growth: "Saved Offline Copy",
                cause: "View saved database record detail.",
                organic: "Verify with local biocontrol remedies.",
                chemical: "Review with fresh scans before applying sprays.",
                fertilizer: "Apply NPK base.",
                recovery: rep.recovery
            };
            displayScanResult(mockRep);
        });
        container.appendChild(div);
    });
}

// 12. SPEECH SYNTHESIS TEXT-TO-SPEECH
function speakAdvice(text) {
    if (!window.speechSynthesis) return;

    // Reset synthesis queue
    window.speechSynthesis.cancel();

    const speed = parseFloat(document.getElementById('voice-speed').value) || 1.0;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speed;

    const voices = window.speechSynthesis.getVoices();
    let accentVoice = null;

    if (currentLanguage === 'hi') {
        accentVoice = voices.find(v => v.lang.includes('hi-IN'));
    } else if (currentLanguage === 'bn') {
        accentVoice = voices.find(v => v.lang.includes('bn-IN'));
    }
    
    if (!accentVoice) {
        accentVoice = voices.find(v => v.lang.includes('en-IN'));
    }

    if (accentVoice) {
        utterance.voice = accentVoice;
    }
    window.speechSynthesis.speak(utterance);
}
