/* =========================================================
   I18N EXTRA — câu bổ sung cho các tính năng (đủ 8 tiếng). Phần bản dịch lớn hi/ja/ko/zh/fr/es nằm ở js/i18n-langs.js
   (chỉ tải khi khách dùng một trong 6 tiếng đó).
   ========================================================= */
/* Câu mới viết tay (cổng đăng nhập + thông báo dịch tự động) — luôn ghi đè */
(function () {
  const G = {
    en:{ lock_title:"Sign in to join", lock_sub:"Create a free account or sign in to use this section.", lock_note:"It only takes a minute. Your tasks and progress are saved to your account.", translating:"translating…", translated_all:"translated into all languages", translate_partial:"Saved. {n} language(s) could not be translated right now. Press save again to retry." },
    vi:{ lock_title:"Đăng nhập để tham gia", lock_sub:"Tạo tài khoản miễn phí hoặc đăng nhập để dùng mục này.", lock_note:"Chỉ mất một phút. Việc cần làm và tiến độ của bạn được lưu vào tài khoản.", translating:"đang dịch…", translated_all:"đã dịch sang mọi ngôn ngữ", translate_partial:"Đã lưu. {n} ngôn ngữ chưa dịch được lúc này. Bấm lưu lại để dịch tiếp." },
    hi:{ lock_title:"शामिल होने के लिए साइन इन करें", lock_sub:"इस सेक्शन का उपयोग करने के लिए मुफ़्त खाता बनाएँ या साइन इन करें।", lock_note:"बस एक मिनट लगता है। आपके कार्य और प्रगति आपके खाते में सहेजे जाते हैं।", translating:"अनुवाद हो रहा है…", translated_all:"सभी भाषाओं में अनुवाद हो गया", translate_partial:"सहेज लिया गया। {n} भाषा(ओं) का अनुवाद अभी नहीं हो सका। दोबारा सहेजें।" },
    ja:{ lock_title:"参加するにはサインイン", lock_sub:"このコーナーを使うには、無料アカウントを作成するかサインインしてください。", lock_note:"1分で完了します。タスクや進捗はアカウントに保存されます。", translating:"翻訳中…", translated_all:"すべての言語に翻訳しました", translate_partial:"保存しました。{n} 言語は翻訳できませんでした。もう一度保存してください。" },
    ko:{ lock_title:"참여하려면 로그인", lock_sub:"이 메뉴를 이용하려면 무료 계정을 만들거나 로그인해 주세요.", lock_note:"1분이면 충분해요. 할 일과 진행 상황이 계정에 저장됩니다.", translating:"번역 중…", translated_all:"모든 언어로 번역됨", translate_partial:"저장했어요. {n}개 언어는 번역하지 못했어요. 다시 저장해 주세요." },
    zh:{ lock_title:"登录后参与", lock_sub:"创建免费账号或登录后即可使用此栏目。", lock_note:"只需一分钟。你的待办和进度会保存在账号里。", translating:"翻译中…", translated_all:"已翻译成所有语言", translate_partial:"已保存。有 {n} 种语言暂时无法翻译，请再次保存重试。" },
    fr:{ lock_title:"Connectez-vous pour participer", lock_sub:"Créez un compte gratuit ou connectez-vous pour utiliser cette rubrique.", lock_note:"Cela ne prend qu'une minute. Vos tâches et votre progression sont enregistrées dans votre compte.", translating:"traduction…", translated_all:"traduit dans toutes les langues", translate_partial:"Enregistré. {n} langue(s) n'ont pas pu être traduites. Enregistrez à nouveau pour réessayer." },
    es:{ lock_title:"Inicia sesión para participar", lock_sub:"Crea una cuenta gratis o inicia sesión para usar esta sección.", lock_note:"Solo toma un minuto. Tus tareas y tu progreso se guardan en tu cuenta.", translating:"traduciendo…", translated_all:"traducido a todos los idiomas", translate_partial:"Guardado. {n} idioma(s) no se pudieron traducir ahora. Guarda de nuevo para reintentar." }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* Nhạc ở Phòng tập trung + trang "Đồ mình dùng" (viết tay, luôn ghi đè) */
(function () {
  const G = {
    en:{ nav_gear:"My gear", gear_title:"Gear I use", gear_sub:"The things on my desk that help me study. Handy if you want a similar setup.", gear_disclose:"Some links on this page are affiliate links. If you buy through them I may earn a small commission, at no extra cost to you. Thank you for supporting the channel.", gear_view:"View item", gear_empty:"Nothing here yet. Check back soon.",
      music_title:"Music for focus", music_sub:"Pick something to study with. Playlists open in a player right here.", amb_title:"Ambient sound", amb_off:"Off", amb_rain:"Rain", amb_brown:"Brown noise", amb_white:"White noise",amb_calm:"Chill pad", amb_vol:"Volume", music_picks:"Playlist ideas", music_recent:"What I've been listening to lately", music_play:"Play here", music_open:"Open", music_close:"Close player", music_more:"More ideas (opens YouTube)",
      mood_lofi:"Lo-fi beats", mood_piano:"Soft piano", mood_jazz:"Café jazz", mood_rain:"Rain & thunder", mood_classical:"Classical focus", mood_nature:"Nature sounds" },
    vi:{ nav_gear:"Đồ mình dùng", gear_title:"Đồ mình dùng", gear_sub:"Những món trên bàn học giúp mình tập trung. Tiện nếu bạn muốn có góc học giống vậy.", gear_disclose:"Một số link ở trang này là link affiliate. Nếu bạn mua qua link, mình có thể nhận một khoản hoa hồng nhỏ, bạn không phải trả thêm gì. Cảm ơn bạn đã ủng hộ kênh.", gear_view:"Xem sản phẩm", gear_empty:"Chưa có gì ở đây. Bạn quay lại sau nhé.",
      music_title:"Nhạc để tập trung", music_sub:"Chọn thứ gì đó để học cùng. Danh sách nhạc mở ngay trong khung phát tại đây.", amb_title:"Âm thanh nền", amb_off:"Tắt", amb_rain:"Tiếng mưa", amb_brown:"Ồn nâu", amb_white:"Ồn trắng",amb_calm:"Nhạc êm", amb_vol:"Âm lượng", music_picks:"Gợi ý danh sách nhạc", music_recent:"Nhạc mình nghe gần đây", music_play:"Phát tại đây", music_open:"Mở", music_close:"Đóng trình phát", music_more:"Thêm ý tưởng (mở YouTube)",
      mood_lofi:"Nhạc lo-fi", mood_piano:"Piano nhẹ", mood_jazz:"Jazz quán cà phê", mood_rain:"Mưa và sấm", mood_classical:"Nhạc cổ điển", mood_nature:"Âm thanh thiên nhiên" },
    hi:{ nav_gear:"मेरा सामान", gear_title:"मैं जो सामान इस्तेमाल करता हूँ", gear_sub:"मेरी स्टडी डेस्क की वो चीज़ें जो पढ़ाई में मदद करती हैं। अगर आप भी ऐसा सेटअप चाहते हैं तो काम आएँगी।", gear_disclose:"इस पेज के कुछ लिंक एफ़िलिएट लिंक हैं। अगर आप इनसे ख़रीदारी करते हैं तो मुझे थोड़ा कमीशन मिल सकता है, आपको कोई अतिरिक्त पैसा नहीं देना पड़ता। चैनल का साथ देने के लिए धन्यवाद।", gear_view:"प्रोडक्ट देखें", gear_empty:"अभी यहाँ कुछ नहीं है। जल्द ही फिर देखें।",
      music_title:"फोकस के लिए संगीत", music_sub:"पढ़ाई के साथ सुनने के लिए कुछ चुनें। प्लेलिस्ट यहीं प्लेयर में खुलती हैं।", amb_title:"आसपास की आवाज़", amb_off:"बंद", amb_rain:"बारिश", amb_brown:"ब्राउन नॉइज़", amb_white:"व्हाइट नॉइज़",amb_calm:"शांत धुन", amb_vol:"आवाज़", music_picks:"प्लेलिस्ट के सुझाव", music_recent:"मैं हाल में क्या सुन रहा हूँ", music_play:"यहीं चलाएँ", music_open:"खोलें", music_close:"प्लेयर बंद करें", music_more:"और सुझाव (YouTube खुलेगा)",
      mood_lofi:"लो-फ़ाई बीट्स", mood_piano:"हल्का पियानो", mood_jazz:"कैफ़े जैज़", mood_rain:"बारिश और गरज", mood_classical:"क्लासिकल फोकस", mood_nature:"प्रकृति की आवाज़ें" },
    ja:{ nav_gear:"使っているもの", gear_title:"使っているもの", gear_sub:"勉強に役立っている机まわりのアイテムです。同じ環境を作りたい方の参考にどうぞ。", gear_disclose:"このページのリンクの一部はアフィリエイトリンクです。リンク経由で購入すると、追加料金なしで私に少額の報酬が入ることがあります。チャンネルを応援してくれてありがとうございます。", gear_view:"商品を見る", gear_empty:"まだ何もありません。またのぞいてください。",
      music_title:"集中のための音楽", music_sub:"勉強のお供を選んでください。プレイリストはこのページ内のプレーヤーで開きます。", amb_title:"環境音", amb_off:"オフ", amb_rain:"雨", amb_brown:"ブラウンノイズ", amb_white:"ホワイトノイズ",amb_calm:"やすらぎの音色", amb_vol:"音量", music_picks:"プレイリストのおすすめ", music_recent:"最近聴いているもの", music_play:"ここで再生", music_open:"開く", music_close:"プレーヤーを閉じる", music_more:"ほかのアイデア（YouTubeが開きます）",
      mood_lofi:"ローファイ", mood_piano:"やさしいピアノ", mood_jazz:"カフェジャズ", mood_rain:"雨と雷", mood_classical:"集中クラシック", mood_nature:"自然の音" },
    ko:{ nav_gear:"내가 쓰는 것들", gear_title:"내가 쓰는 것들", gear_sub:"공부에 도움이 되는 제 책상 위 물건들이에요. 비슷하게 꾸미고 싶다면 참고해 보세요.", gear_disclose:"이 페이지의 일부 링크는 제휴 링크입니다. 링크를 통해 구매하시면 추가 비용 없이 제가 소정의 수수료를 받을 수 있어요. 채널을 응원해 주셔서 감사합니다.", gear_view:"상품 보기", gear_empty:"아직 아무것도 없어요. 곧 다시 들러 주세요.",
      music_title:"집중을 위한 음악", music_sub:"공부할 때 들을 것을 골라 보세요. 플레이리스트는 이 페이지의 플레이어에서 바로 열려요.", amb_title:"배경 소리", amb_off:"끄기", amb_rain:"빗소리", amb_brown:"브라운 노이즈", amb_white:"화이트 노이즈",amb_calm:"차분한 선율", amb_vol:"볼륨", music_picks:"추천 플레이리스트", music_recent:"요즘 듣는 음악", music_play:"여기서 재생", music_open:"열기", music_close:"플레이어 닫기", music_more:"더 많은 아이디어 (YouTube가 열려요)",
      mood_lofi:"로파이", mood_piano:"잔잔한 피아노", mood_jazz:"카페 재즈", mood_rain:"비와 천둥", mood_classical:"집중용 클래식", mood_nature:"자연의 소리" },
    zh:{ nav_gear:"我在用的东西", gear_title:"我在用的东西", gear_sub:"书桌上帮我专注学习的小物件。想布置类似的学习角落可以参考。", gear_disclose:"本页部分链接为联盟推广链接。如果你通过这些链接购买，我可能会获得一小笔佣金，你不需要额外付费。感谢你支持频道。", gear_view:"查看商品", gear_empty:"这里还没有内容，过阵子再来看看。",
      music_title:"专注音乐", music_sub:"选一点陪你学习的声音。歌单会直接在本页的播放器里打开。", amb_title:"环境音", amb_off:"关闭", amb_rain:"雨声", amb_brown:"棕噪音", amb_white:"白噪音",amb_calm:"舒缓旋律", amb_vol:"音量", music_picks:"歌单推荐", music_recent:"我最近在听", music_play:"在此播放", music_open:"打开", music_close:"关闭播放器", music_more:"更多灵感（打开 YouTube）",
      mood_lofi:"Lo-fi 音乐", mood_piano:"轻柔钢琴", mood_jazz:"咖啡馆爵士", mood_rain:"雨声与雷声", mood_classical:"专注古典乐", mood_nature:"自然之声" },
    fr:{ nav_gear:"Mon matériel", gear_title:"Le matériel que j'utilise", gear_sub:"Les objets de mon bureau qui m'aident à étudier. Pratique si vous voulez un coin d'étude similaire.", gear_disclose:"Certains liens de cette page sont des liens d'affiliation. Si vous achetez via ces liens, je peux percevoir une petite commission, sans frais supplémentaires pour vous. Merci de soutenir la chaîne.", gear_view:"Voir le produit", gear_empty:"Rien ici pour l'instant. Revenez bientôt.",
      music_title:"Musique pour se concentrer", music_sub:"Choisissez de quoi étudier. Les playlists s'ouvrent dans un lecteur ici même.", amb_title:"Son d'ambiance", amb_off:"Désactivé", amb_rain:"Pluie", amb_brown:"Bruit brun", amb_white:"Bruit blanc",amb_calm:"Mélodie douce", amb_vol:"Volume", music_picks:"Idées de playlists", music_recent:"Ce que j'écoute en ce moment", music_play:"Lire ici", music_open:"Ouvrir", music_close:"Fermer le lecteur", music_more:"Plus d'idées (ouvre YouTube)",
      mood_lofi:"Lo-fi", mood_piano:"Piano doux", mood_jazz:"Jazz de café", mood_rain:"Pluie et orage", mood_classical:"Classique pour se concentrer", mood_nature:"Sons de la nature" },
    es:{ nav_gear:"Lo que uso", gear_title:"Lo que uso para estudiar", gear_sub:"Las cosas de mi escritorio que me ayudan a estudiar. Útil si quieres un rincón de estudio parecido.", gear_disclose:"Algunos enlaces de esta página son de afiliados. Si compras a través de ellos, puedo recibir una pequeña comisión sin coste extra para ti. Gracias por apoyar el canal.", gear_view:"Ver producto", gear_empty:"Aún no hay nada aquí. Vuelve pronto.",
      music_title:"Música para concentrarte", music_sub:"Elige algo para estudiar. Las listas se abren en un reproductor aquí mismo.", amb_title:"Sonido ambiental", amb_off:"Apagado", amb_rain:"Lluvia", amb_brown:"Ruido marrón", amb_white:"Ruido blanco",amb_calm:"Melodía suave", amb_vol:"Volumen", music_picks:"Ideas de listas", music_recent:"Lo que escucho últimamente", music_play:"Reproducir aquí", music_open:"Abrir", music_close:"Cerrar reproductor", music_more:"Más ideas (abre YouTube)",
      mood_lofi:"Lo-fi", mood_piano:"Piano suave", mood_jazz:"Jazz de cafetería", mood_rain:"Lluvia y truenos", mood_classical:"Clásica para concentrarte", mood_nature:"Sonidos de la naturaleza" }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* Ô xem stream trong Phòng tập trung */
(function () {
  const G = {
    en:{ focus_stream:"Watch the stream", focus_stream_hide:"Hide", focus_stream_show:"Show" },
    vi:{ focus_stream:"Xem stream", focus_stream_hide:"Ẩn", focus_stream_show:"Hiện" },
    hi:{ focus_stream:"स्ट्रीम देखें", focus_stream_hide:"छिपाएँ", focus_stream_show:"दिखाएँ" },
    ja:{ focus_stream:"配信を見る", focus_stream_hide:"隠す", focus_stream_show:"表示" },
    ko:{ focus_stream:"스트림 보기", focus_stream_hide:"숨기기", focus_stream_show:"보기" },
    zh:{ focus_stream:"观看直播", focus_stream_hide:"隐藏", focus_stream_show:"显示" },
    fr:{ focus_stream:"Regarder le live", focus_stream_hide:"Masquer", focus_stream_show:"Afficher" },
    es:{ focus_stream:"Ver el directo", focus_stream_hide:"Ocultar", focus_stream_show:"Mostrar" }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* Mục cảm ơn người đồng hành */
(function () {
  const G = {
    en:{ thanks_title:"Thank you, companions", thanks_text:"These kind people support the channel every month. Thank you for keeping the streams going." },
    vi:{ thanks_title:"Cảm ơn những người đồng hành", thanks_text:"Những người bạn tốt này ủng hộ kênh mỗi tháng. Cảm ơn các bạn đã giúp mình giữ những buổi stream." },
    hi:{ thanks_title:"साथियों का धन्यवाद", thanks_text:"ये दयालु लोग हर महीने चैनल का साथ देते हैं। स्ट्रीम जारी रखने में मदद के लिए धन्यवाद।" },
    ja:{ thanks_title:"仲間のみなさん、ありがとう", thanks_text:"毎月チャンネルを支えてくれている優しい方々です。配信を続けられるのはみなさんのおかげです。" },
    ko:{ thanks_title:"동반자 여러분, 감사합니다", thanks_text:"매달 채널을 후원해 주시는 고마운 분들이에요. 스트림을 이어갈 수 있게 도와주셔서 감사합니다." },
    zh:{ thanks_title:"感谢每一位同伴", thanks_text:"这些温暖的人每个月都在支持频道。谢谢你们让直播得以继续。" },
    fr:{ thanks_title:"Merci aux compagnons", thanks_text:"Ces personnes généreuses soutiennent la chaîne chaque mois. Merci de permettre aux lives de continuer." },
    es:{ thanks_title:"Gracias, acompañantes", thanks_text:"Estas personas amables apoyan el canal cada mes. Gracias por ayudar a que sigan los directos." }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* Khung stream trong Phòng tập trung: chọn live hoặc video đã live */
(function () {
  const G = {
    en:{ focus_stream_live:"Live now", focus_stream_past:"Past streams & videos" },
    vi:{ focus_stream_live:"Đang live", focus_stream_past:"Các buổi live và video trước đó" },
    hi:{ focus_stream_live:"अभी लाइव", focus_stream_past:"पिछली स्ट्रीम और वीडियो" },
    ja:{ focus_stream_live:"ライブ中", focus_stream_past:"過去の配信と動画" },
    ko:{ focus_stream_live:"라이브 중", focus_stream_past:"지난 스트림과 영상" },
    zh:{ focus_stream_live:"正在直播", focus_stream_past:"往期直播和视频" },
    fr:{ focus_stream_live:"En direct", focus_stream_past:"Lives et vidéos passés" },
    es:{ focus_stream_live:"En directo", focus_stream_past:"Directos y vídeos anteriores" }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* Bản dịch cho phần Companions / thanh toán / ghi chú điện thoại (hi, ja, ko, zh, fr, es). Thêm chữ mới vào js/i18n.js (en, vi) thì thêm bản dịch tương ứng ở đây. */
(function () {
  const X = {
    hi:{"cc_msg_label": "मेरे लिए संदेश (वैकल्पिक)", "cc_msg_ph": "कुछ बताना चाहें?", "pass_show": "पासवर्ड दिखाएँ", "pass_hide": "पासवर्ड छिपाएँ", "stream_replay": "अभी कोई लाइव नहीं है, नवीनतम वीडियो दोबारा चल रहा है।", "watch_check_live": "देखें कि लाइव चल रहा है या नहीं", "todo_progress": "{d}/{n} पूरे", "todo_clear": "पूरे किए हुए हटाएँ", "todo_cur": "इस पर ध्यान दें", "todo_cur_now": "अभी ध्यान दे रहे हैं", "todo_pomos": "इस काम पर पूरे किए गए फ़ोकस सत्र", "don_mail_label": "आपका ईमेल (ट्रांसफ़र नोट के रूप में)", "pay_mail_hint": "ट्रांसफ़र नोट में अपना ईमेल वैसा ही लिखें जैसा दिख रहा है। कुछ बैंक @ या . जैसे चिह्न हटा देते हैं या लंबा नोट छोटा कर देते हैं। कोई बात नहीं, मैं अक्षरों और राशि से आपका भुगतान पहचान लेती/लेता हूँ।", "comp_vnd_mail": "ट्रांसफ़र नोट में अपने अकाउंट का ईमेल वैसा ही लिखें जैसा दिख रहा है। कुछ बैंक @ या . जैसे चिह्न हटा देते हैं या लंबा नोट छोटा कर देते हैं। कोई बात नहीं, मैं अक्षरों से आपका भुगतान पहचान लेती/लेता हूँ। फिर नीचे \"मैंने भुगतान कर दिया\" दबाएँ।", "new_focus_title": "नया: आपका प्लानर अब फ़ोकस रूम में है", "new_focus_text": "आज के प्लानर के काम अब आपकी टू-डू सूची के नीचे दिखते हैं, और यहाँ टिक करने से प्लानर में भी टिक हो जाता है। किसी काम को आज के प्लानर में ले जाने के लिए उसके कैलेंडर बटन का उपयोग करें।", "new_tease_title": "अपना सप्ताह बनाएँ, काम टिक करें और देखें कितना हुआ", "new_tease_text": "रोज़ के लक्ष्य, घंटी वाले रिमाइंडर और सौम्य साप्ताहिक समीक्षा वाला साप्ताहिक प्लानर। प्लान ख़रीदे बिना भी आप इसका प्रीव्यू देख सकते हैं।", "new_tease_link": "प्लानर देखें", "new_pl_title": "आपके प्लानर में नया क्या है", "new_pl_text": "रिमाइंडर आने पर घंटी, अगले सप्ताह में खिसकाए गए कामों को वापस लाने का बटन, फ़ोन पर सरल दिन-सूची, और आज के काम अब फ़ोकस रूम में भी दिखते हैं।", "focus_pl_title": "आज आपके प्लानर में", "focus_pl_open": "प्लानर खोलें", "focus_pl_empty": "आज आपके प्लानर में कुछ तय नहीं है।", "todo_to_pl": "आज के प्लानर में ले जाएँ", "todo_to_pl_done": "आज के प्लानर में ले जाया गया।", "comp_perk4": "आपका अपना निजी साप्ताहिक प्लानर (साप्ताहिक योजना), साथ में अपने-आप बनने वाली साप्ताहिक समीक्षा", "club_load_fail": "आपकी यात्रा लोड नहीं हो सकी।", "club_retry": "फिर से कोशिश करें", "nav_planner": "साप्ताहिक योजना", "cc_title": "भुगतान कर दिया?", "cc_sub": "यहाँ बता दें, ताकि आपके खाते में प्लानर खोला जा सके। नए संदेश हर दिन देखे जाते हैं।", "cc_btn": "मैंने भुगतान कर दिया", "cc_renew": "नवीनीकरण करें", "cc_method": "भुगतान का तरीका", "cc_m_kofi": "Ko-fi", "cc_m_bank": "बैंक ट्रांसफर", "cc_m_paypal": "PayPal", "cc_m_other": "अन्य", "cc_note_label": "Ko-fi पर आपका नाम, या ट्रांसफर नोट", "comp_pay_vn": "VND में भुगतान (बैंक ट्रांसफर)", "comp_pay_kofi": "USD (Ko-fi / PayPal)", "comp_vnd_amt": "साथी, प्रति माह: {a}", "comp_vnd_sum": "राशि (VND)", "comp_vnd_login": "अपना ट्रांसफर नोट पाने के लिए साइन इन करें।", "comp_vnd_hint": "ट्रांसफर नोट को ठीक वैसे ही रखें जैसा दिखाया गया है, फिर नीचे \"मैंने भुगतान कर दिया\" दबाएँ ताकि मैं आपका प्लानर खोल सकूँ।", "comp_plan_1": "1 महीना", "comp_plan_3": "3 महीने", "comp_plan_12": "12 महीने", "comp_save": "{p}% बचत", "cc_months": "आपने कितने महीनों के लिए भुगतान किया?", "don_bonus": "{p} से: आपको 1 महीने की साथी सदस्यता भी मिलती है (अपने-आप नवीनीकरण नहीं होगा)। भुगतान के बाद साथी बॉक्स में \"मैंने भुगतान कर दिया\" दबाएँ।", "comp_pay_prepaid": "PayPal से एक बार {a} का भुगतान करें", "comp_usd_note1": "Ko-fi सदस्यता: हर महीने अपने-आप नवीनीकरण होता है, Ko-fi पर कभी भी रद्द करें।", "comp_usd_note": "एक बार का भुगतान, अपने-आप नवीनीकरण नहीं। फिर नीचे \"मैंने भुगतान कर दिया\" दबाएँ और अपने भुगतान पर दिया गया नाम या ईमेल लिखें।", "cc_note_ph": "ताकि मैं आपका भुगतान ढूँढ सकूँ", "cc_note_req": "कृपया इसे भरें ताकि मैं आपका भुगतान जाँच सकूँ।", "cc_send": "भेजें", "cc_sent": "भेज दिया गया। आपका प्लानर जल्द ही खोल दिया जाएगा।", "cc_pending": "{d} को भेजा गया। पुष्टि का इंतज़ार है। मंज़ूरी मिलते ही प्लानर यहाँ खुल जाएगा।", "cc_active": "आप {d} तक साथी हैं।", "cc_active_open": "आप साथी हैं।", "cc_rejected": "मुझे वह भुगतान नहीं मिला। कृपया जानकारी जाँचकर फिर से भेजें।", "cc_login": "पहले साइन इन करें, ताकि मुझे पता चले कि कौन-सा खाता खोलना है।", "cc_err": "भेजा नहीं जा सका। कृपया फिर से कोशिश करें।", "club_broken": "आपका एक दिन छूट गया, इसलिए {n} दिनों की आपकी स्ट्रीक रीसेट हो गई। आज चेक इन करें और दिन 1 से फिर शुरू करें।", "club_keep": "अपनी स्ट्रीक बनाए रखने के लिए आज चेक इन करें।", "club_best": "सबसे लंबी स्ट्रीक: {n} दिन", "prep_break": "सेटअप और अभिवादन", "phone_note_title": "जानबूझकर कंप्यूटर को प्राथमिकता दी गई है", "phone_note_text": "Ép Study Room फ़ोन पर भी चलता है, लेकिन इसे कंप्यूटर के लिए बनाया गया है। पढ़ाई या काम के समय कंप्यूटर इस्तेमाल करें और फ़ोन दूर रख दें, इससे आप ज़्यादा देर तक ध्यान लगा पाते हैं। फ़ोन का उपयोग सिर्फ़ शेड्यूल देखने या कोई काम टिक करने के लिए करें।", "phone_note_ok": "समझ गया"},
    ja:{"cc_msg_label": "メッセージ(任意)", "cc_msg_ph": "お伝えしたいことがあればどうぞ", "pass_show": "パスワードを表示", "pass_hide": "パスワードを隠す", "stream_replay": "現在ライブはありません。最新の動画を再生しています。", "watch_check_live": "ライブ中か確認する", "todo_progress": "{d}/{n}件完了", "todo_clear": "完了したものを削除", "todo_cur": "これに集中する", "todo_cur_now": "集中中", "todo_pomos": "このタスクで終えた集中セッション", "don_mail_label": "あなたのメールアドレス(振込メモに使います)", "pay_mail_hint": "振込メモには、表示されているとおりメールアドレスを入力してください。銀行によっては @ や . などの記号が消えたり、長いメモが短くなったりしますが問題ありません。文字と金額で支払いを照合します。", "comp_vnd_mail": "振込メモには、表示されているとおりアカウントのメールアドレスを入力してください。銀行によっては @ や . などの記号が消えたり、長いメモが短くなったりしますが問題ありません。文字で支払いを照合します。その後、下の「支払い済み」を押してください。", "new_focus_title": "新機能:プランナーが集中ルームで使えます", "new_focus_text": "今日のプランナーのタスクがやることリストの下に表示され、ここでチェックするとプランナーにも反映されます。やることのカレンダーボタンで、今日のプランナーに移せます。", "new_tease_title": "1週間を計画して、チェックして、成果を見てみよう", "new_tease_text": "毎日の目標、チャイム付きのリマインダー、やさしい週間レビューがある週間プランナー。プランを購入しなくてもプレビューできます。", "new_tease_link": "プランナーを見る", "new_pl_title": "プランナーの新機能", "new_pl_text": "リマインダーのチャイム、来週に移したタスクを元に戻すボタン、スマホで見やすい日別リスト、そして今日のタスクが集中ルームにも表示されます。", "focus_pl_title": "今日のプランナー", "focus_pl_open": "プランナーを開く", "focus_pl_empty": "今日のプランナーに予定はありません。", "todo_to_pl": "今日のプランナーに移す", "todo_to_pl_done": "今日のプランナーに移しました。", "comp_perk4": "自分だけの週間プランナー(週間プラン)と、自動の週次レビュー", "club_load_fail": "あなたの旅を読み込めませんでした。", "club_retry": "もう一度試す", "nav_planner": "週間プラン", "cc_title": "お支払いはお済みですか?", "cc_sub": "ここで教えてください。あなたのアカウントでプランナーを解放します。新しいメッセージは毎日確認しています。", "cc_btn": "支払いました", "cc_renew": "更新する", "cc_method": "支払い方法", "cc_m_kofi": "Ko-fi", "cc_m_bank": "銀行振込", "cc_m_paypal": "PayPal", "cc_m_other": "その他", "cc_note_label": "Ko-fiでのお名前、または振込メモ", "comp_pay_vn": "VNDで支払う(銀行振込)", "comp_pay_kofi": "USD(Ko-fi / PayPal)", "comp_vnd_amt": "仲間・月額:{a}", "comp_vnd_sum": "金額(VND)", "comp_vnd_login": "ログインすると、あなた専用の振込メモが表示されます。", "comp_vnd_hint": "振込メモは表示のとおりに入力してください。そのあと下の「支払いました」をタップすると、プランナーを解放します。", "comp_plan_1": "1か月", "comp_plan_3": "3か月", "comp_plan_12": "12か月", "comp_save": "{p}%お得", "cc_months": "何か月分をお支払いしましたか?", "don_bonus": "{p}以上のご支援で、仲間として1か月分もプレゼント(自動更新なし)。お支払い後、仲間のボックスで「支払いました」をタップしてください。", "comp_pay_prepaid": "PayPalで{a}を一括払い", "comp_usd_note1": "Ko-fiメンバーシップ:毎月自動更新、Ko-fiでいつでも解約できます。", "comp_usd_note": "1回払いで、自動更新はありません。そのあと下の「支払いました」をタップし、お支払い時の名前かメールアドレスを入力してください。", "cc_note_ph": "お支払いを確認するための情報", "cc_note_req": "お支払いを確認できるよう、ご入力をお願いします。", "cc_send": "送信", "cc_sent": "送信しました。まもなくプランナーを解放します。", "cc_pending": "{d}に送信しました。確認をお待ちください。承認され次第、ここでプランナーが使えるようになります。", "cc_active": "{d}まで仲間です。", "cc_active_open": "あなたは仲間です。", "cc_rejected": "お支払いが見つかりませんでした。内容を確認して、もう一度送信してください。", "cc_login": "どのアカウントを解放するか分かるよう、先にログインしてください。", "cc_err": "送信できませんでした。もう一度お試しください。", "club_broken": "1日お休みしたため、{n}日の連続記録がリセットされました。今日チェックインして、また1日目から始めましょう。", "club_keep": "今日チェックインして、連続記録をつなげましょう。", "club_best": "最長記録:{n}日", "prep_break": "準備とあいさつ", "phone_note_title": "あえてパソコン優先で作っています", "phone_note_text": "Ép Study Room はスマホでも使えますが、パソコン向けに作られています。勉強や仕事のときはパソコンを使い、スマホはしまっておくと、集中が長く続きます。スマホは予定を確認したり、タスクにチェックを入れたりするときだけにしましょう。", "phone_note_ok": "わかりました"},
    ko:{"cc_msg_label": "남기실 말씀(선택)", "cc_msg_ph": "전하고 싶은 말이 있나요?", "pass_show": "비밀번호 보기", "pass_hide": "비밀번호 숨기기", "stream_replay": "지금은 라이브가 없어요. 최신 영상을 다시 보여드려요.", "watch_check_live": "라이브 중인지 확인하기", "todo_progress": "{d}/{n} 완료", "todo_clear": "완료한 항목 지우기", "todo_cur": "이 일에 집중하기", "todo_cur_now": "집중 중", "todo_pomos": "이 일로 마친 집중 세션", "don_mail_label": "내 이메일(송금 메모로 사용)", "pay_mail_hint": "송금 메모에는 표시된 그대로 이메일을 입력하세요. 일부 은행은 @ 나 . 같은 기호를 지우거나 긴 메모를 줄이기도 하지만 괜찮아요. 글자와 금액으로 결제를 확인해요.", "comp_vnd_mail": "송금 메모에는 표시된 그대로 계정 이메일을 입력하세요. 일부 은행은 @ 나 . 같은 기호를 지우거나 긴 메모를 줄이기도 하지만 괜찮아요. 글자로 결제를 확인해요. 그런 다음 아래의 \"결제했어요\"를 눌러 주세요.", "new_focus_title": "새 기능: 플래너가 집중 룸에 들어왔어요", "new_focus_text": "오늘 플래너의 할 일이 할 일 목록 아래에 표시되고, 여기서 체크하면 플래너에도 체크돼요. 할 일의 달력 버튼으로 오늘 플래너로 옮길 수도 있어요.", "new_tease_title": "한 주를 계획하고, 체크하고, 성과를 확인하세요", "new_tease_text": "하루 목표, 알림음이 있는 리마인더, 부드러운 주간 리뷰를 갖춘 주간 플래너예요. 플랜을 구매하지 않아도 미리 볼 수 있어요.", "new_tease_link": "플래너 보기", "new_pl_title": "주간 계획표의 새 기능", "new_pl_text": "리마인더 알림음, 다음 주로 옮긴 할 일을 되돌리는 버튼, 휴대폰에서 더 간단해진 하루 목록, 그리고 오늘 할 일이 집중 룸에도 표시돼요.", "focus_pl_title": "오늘의 플래너", "focus_pl_open": "플래너 열기", "focus_pl_empty": "오늘 플래너에 계획된 일이 없어요.", "todo_to_pl": "오늘 플래너로 옮기기", "todo_to_pl_done": "오늘 플래너로 옮겼어요.", "comp_perk4": "자동 주간 리뷰가 있는 나만의 비공개 주간 플래너(주간 계획표)", "club_load_fail": "여정을 불러오지 못했어요.", "club_retry": "다시 시도", "nav_planner": "주간 계획표", "cc_title": "이미 결제하셨나요?", "cc_sub": "여기에 알려 주시면 계정의 플래너를 열어 드릴게요. 새 메시지는 매일 확인하고 있어요.", "cc_btn": "결제했어요", "cc_renew": "갱신", "cc_method": "결제 방법", "cc_m_kofi": "Ko-fi", "cc_m_bank": "계좌 이체", "cc_m_paypal": "PayPal", "cc_m_other": "기타", "cc_note_label": "Ko-fi 이름 또는 이체 메모", "comp_pay_vn": "VND로 결제 (계좌 이체)", "comp_pay_kofi": "USD (Ko-fi / PayPal)", "comp_vnd_amt": "동반자, 월 {a}", "comp_vnd_sum": "금액 (VND)", "comp_vnd_login": "로그인하면 나만의 이체 메모를 받을 수 있어요.", "comp_vnd_hint": "이체 메모는 표시된 그대로 입력하시고, 아래의 \"결제했어요\"를 눌러 주세요. 플래너를 열어 드릴게요.", "comp_plan_1": "1개월", "comp_plan_3": "3개월", "comp_plan_12": "12개월", "comp_save": "{p}% 절약", "cc_months": "몇 개월 결제하셨나요?", "don_bonus": "{p}부터: 동반자 1개월도 함께 드려요 (자동 갱신 없음). 결제 후 동반자 박스에서 \"결제했어요\"를 눌러 주세요.", "comp_pay_prepaid": "PayPal로 {a} 한 번 결제", "comp_usd_note1": "Ko-fi 멤버십: 매월 갱신되며, Ko-fi에서 언제든 해지할 수 있어요.", "comp_usd_note": "한 번만 결제하며 자동 갱신은 없어요. 그다음 아래의 \"결제했어요\"를 누르고 결제에 사용한 이름이나 이메일을 적어 주세요.", "cc_note_ph": "결제 내역을 찾을 수 있도록", "cc_note_req": "결제를 확인할 수 있도록 입력해 주세요.", "cc_send": "보내기", "cc_sent": "보냈어요. 곧 플래너를 열어 드릴게요.", "cc_pending": "{d}에 보냈어요. 확인을 기다리고 있어요. 승인하면 여기서 플래너가 열려요.", "cc_active": "{d}까지 동반자예요.", "cc_active_open": "동반자예요.", "cc_rejected": "해당 결제를 찾지 못했어요. 내용을 확인하고 다시 보내 주세요.", "cc_login": "어느 계정을 열어야 할지 알 수 있도록 먼저 로그인해 주세요.", "cc_err": "보내지 못했어요. 다시 시도해 주세요.", "club_broken": "하루를 건너뛰어 {n}일 연속 기록이 초기화되었어요. 오늘 체크인하고 1일부터 다시 시작해요.", "club_keep": "오늘 체크인하고 연속 기록을 이어 가요.", "club_best": "최장 연속: {n}일", "prep_break": "준비 및 인사", "phone_note_title": "일부러 컴퓨터를 우선해 만들었어요", "phone_note_text": "Ép Study Room은 휴대폰에서도 쓸 수 있지만 컴퓨터에 맞게 만들어졌어요. 공부하거나 일할 때는 컴퓨터를 쓰고 휴대폰은 치워 두면 더 오래 집중할 수 있어요. 휴대폰은 일정을 잠깐 확인하거나 할 일을 체크할 때만 사용하세요.", "phone_note_ok": "알겠어요"},
    zh:{"cc_msg_label": "给我的留言（可选）", "cc_msg_ph": "有什么想告诉我的吗？", "pass_show": "显示密码", "pass_hide": "隐藏密码", "stream_replay": "目前没有直播，正在重播最新视频。", "watch_check_live": "查看是否正在直播", "todo_progress": "已完成 {d}/{n}", "todo_clear": "清除已完成", "todo_cur": "专注这一项", "todo_cur_now": "正在专注", "todo_pomos": "这项任务已完成的专注次数", "don_mail_label": "你的邮箱（用作转账备注）", "pay_mail_hint": "转账备注请按显示内容填写你的邮箱。有些银行会去掉 @ 或 . 等符号，或截短过长的备注，没关系，我会按字母和金额来核对你的付款。", "comp_vnd_mail": "转账备注请按显示内容填写你的账号邮箱。有些银行会去掉 @ 或 . 等符号，或截短过长的备注，没关系，我会按字母来核对你的付款。然后点下方的“我已付款”。", "new_focus_title": "新功能：计划本现在也在专注室里", "new_focus_text": "今日计划本里的任务会显示在待办清单下方，在这里勾选，计划本里也会同步勾选。点待办旁边的日历按钮，可以把它移到今日计划本。", "new_tease_title": "规划一周、逐项打钩、看看完成得怎么样", "new_tease_text": "每周计划本，有每日目标、带提示音的提醒和温和的每周回顾。不购买套餐也可以先预览。", "new_tease_link": "查看计划本", "new_pl_title": "计划本的新功能", "new_pl_text": "提醒时有提示音，可以把移到下周的任务移回来，手机上有更简洁的每日列表，今天的任务也会显示在专注室。", "focus_pl_title": "今日计划本", "focus_pl_open": "打开计划本", "focus_pl_empty": "今天的计划本里还没有安排。", "todo_to_pl": "移到今日计划本", "todo_to_pl_done": "已移到今日计划本。", "comp_perk4": "专属的私人每周计划本（每周计划），附带自动周回顾", "club_load_fail": "无法加载你的旅程。", "club_retry": "重试", "nav_planner": "每周计划", "cc_title": "已经付款了？", "cc_sub": "请在这里告诉我，我会在你的账号上解锁计划本。我每天都会查看新消息。", "cc_btn": "我已付款", "cc_renew": "续订", "cc_method": "付款方式", "cc_m_kofi": "Ko-fi", "cc_m_bank": "银行转账", "cc_m_paypal": "PayPal", "cc_m_other": "其他", "cc_note_label": "你在 Ko-fi 上的名字，或转账备注", "comp_pay_vn": "以越南盾支付（银行转账）", "comp_pay_kofi": "美元（Ko-fi / PayPal）", "comp_vnd_amt": "同伴，每月：{a}", "comp_vnd_sum": "金额（越南盾）", "comp_vnd_login": "登录后即可获得你专属的转账备注。", "comp_vnd_hint": "请完全按照显示的内容填写转账备注，然后点击下方的“我已付款”，我就能为你解锁计划本。", "comp_plan_1": "1 个月", "comp_plan_3": "3 个月", "comp_plan_12": "12 个月", "comp_save": "省 {p}%", "cc_months": "你支付了几个月？", "don_bonus": "从 {p} 起：你还可以获得 1 个月的同伴资格（不自动续订）。付款后，请在“同伴”框中点击“我已付款”。", "comp_pay_prepaid": "通过 PayPal 一次性支付 {a}", "comp_usd_note1": "Ko-fi 会员：每月自动续订，可随时在 Ko-fi 上取消。", "comp_usd_note": "一次性付款，不自动续订。付款后请点击下方的“我已付款”，并填写付款时使用的姓名或邮箱。", "cc_note_ph": "方便我找到你的付款", "cc_note_req": "请填写此项，方便我核对你的付款。", "cc_send": "发送", "cc_sent": "已发送。我会尽快为你解锁计划本。", "cc_pending": "已于 {d} 发送。正在等待确认。我确认后，计划本就会在这里解锁。", "cc_active": "你的同伴资格有效期至 {d}。", "cc_active_open": "你是我们的同伴。", "cc_rejected": "我没有找到这笔付款。请检查信息后重新发送。", "cc_login": "请先登录，这样我才知道要解锁哪个账号。", "cc_err": "发送失败，请重试。", "club_broken": "你中断了一天，所以 {n} 天的连续记录已重置。今天打卡，就能从第 1 天重新开始。", "club_keep": "今天打卡，让连续记录继续下去。", "club_best": "最长连续：{n} 天", "prep_break": "准备与问候", "phone_note_title": "有意以电脑优先设计", "phone_note_text": "Ép Study Room 在手机上也能使用，但它是为电脑设计的。学习或工作时，用电脑并把手机收起来，更容易长时间保持专注。手机只用来看看日程或勾选任务就好。", "phone_note_ok": "知道了"},
    fr:{"cc_msg_label": "Message pour moi (facultatif)", "cc_msg_ph": "Quelque chose à me dire ?", "pass_show": "Afficher le mot de passe", "pass_hide": "Masquer le mot de passe", "stream_replay": "Pas de live pour le moment, lecture de la dernière vidéo.", "watch_check_live": "Vérifier si un live est en cours", "todo_progress": "{d}/{n} terminées", "todo_clear": "Effacer les terminées", "todo_cur": "Se concentrer sur celle-ci", "todo_cur_now": "En cours de concentration", "todo_pomos": "Sessions de focus terminées pour cette tâche", "don_mail_label": "Votre e-mail (utilisé comme note de virement)", "pay_mail_hint": "Utilisez votre e-mail comme note de virement, exactement comme affiché. Certaines banques retirent des symboles comme @ ou . ou raccourcissent les notes longues : ce n'est pas grave, je retrouve votre paiement grâce aux lettres et au montant.", "comp_vnd_mail": "Saisissez l'e-mail de votre compte comme note de virement, exactement comme affiché. Certaines banques retirent des symboles comme @ ou . ou raccourcissent les notes longues : ce n'est pas grave, je retrouve votre paiement grâce aux lettres. Appuyez ensuite sur « J'ai payé » ci-dessous.", "new_focus_title": "Nouveau : votre planificateur est dans la salle de focus", "new_focus_text": "Les tâches du jour de votre planificateur s'affichent sous votre liste de tâches, et les cocher ici les coche dans le planificateur. Le bouton calendrier d'une tâche la déplace vers le planificateur d'aujourd'hui.", "new_tease_title": "Planifiez votre semaine, cochez, voyez votre progression", "new_tease_text": "Un planificateur hebdomadaire avec des objectifs quotidiens, des rappels sonores et un bilan de la semaine tout en douceur. Vous pouvez l'essayer en aperçu sans acheter de formule.", "new_tease_link": "Voir le planificateur", "new_pl_title": "Nouveautés de votre planificateur", "new_pl_text": "Un son lors des rappels, un bouton pour ramener les tâches déplacées à la semaine suivante, une liste par jour plus simple sur mobile, et les tâches du jour s'affichent aussi dans la salle de focus.", "focus_pl_title": "Aujourd'hui dans votre planificateur", "focus_pl_open": "Ouvrir le planificateur", "focus_pl_empty": "Rien de prévu aujourd'hui dans votre planificateur.", "todo_to_pl": "Déplacer vers le planificateur d'aujourd'hui", "todo_to_pl_done": "Déplacé vers le planificateur d'aujourd'hui.", "comp_perk4": "Votre propre planificateur hebdomadaire privé (Plan de la semaine) avec un bilan de la semaine automatique", "club_load_fail": "Impossible de charger votre voyage.", "club_retry": "Réessayer", "nav_planner": "Plan de la semaine", "cc_title": "Déjà payé ?", "cc_sub": "Dites-le-moi ici pour que je débloque le Planificateur sur votre compte. Je consulte les nouveaux messages chaque jour.", "cc_btn": "J'ai payé", "cc_renew": "Renouveler", "cc_method": "Payé via", "cc_m_kofi": "Ko-fi", "cc_m_bank": "Virement bancaire", "cc_m_paypal": "PayPal", "cc_m_other": "Autre", "cc_note_label": "Votre nom sur Ko-fi, ou la référence du virement", "comp_pay_vn": "Payer en VND (virement bancaire)", "comp_pay_kofi": "USD (Ko-fi / PayPal)", "comp_vnd_amt": "Compagnon, par mois : {a}", "comp_vnd_sum": "Montant (VND)", "comp_vnd_login": "Connectez-vous pour obtenir votre propre référence de virement.", "comp_vnd_hint": "Gardez la référence du virement exactement telle qu'affichée, puis appuyez sur « J'ai payé » ci-dessous pour que je débloque votre planificateur.", "comp_plan_1": "1 mois", "comp_plan_3": "3 mois", "comp_plan_12": "12 mois", "comp_save": "économisez {p} %", "cc_months": "Pour combien de mois avez-vous payé ?", "don_bonus": "À partir de {p} : vous obtenez aussi 1 mois en tant que compagnon (sans renouvellement automatique). Après le paiement, appuyez sur « J'ai payé » dans l'encadré Compagnons.", "comp_pay_prepaid": "Payer {a} en une fois avec PayPal", "comp_usd_note1": "Abonnement Ko-fi : se renouvelle chaque mois, résiliable à tout moment sur Ko-fi.", "comp_usd_note": "Un seul paiement, sans renouvellement automatique. Appuyez ensuite sur « J'ai payé » ci-dessous et indiquez le nom ou l'e-mail utilisé pour votre paiement.", "cc_note_ph": "Pour que je retrouve votre paiement", "cc_note_req": "Merci de remplir ce champ pour que je puisse vérifier votre paiement.", "cc_send": "Envoyer", "cc_sent": "Envoyé. Je débloquerai bientôt votre Planificateur.", "cc_pending": "Envoyé le {d}. En attente de confirmation. Le Planificateur se débloque ici dès que je valide.", "cc_active": "Vous êtes compagnon jusqu'au {d}.", "cc_active_open": "Vous êtes compagnon.", "cc_rejected": "Je n'ai pas trouvé ce paiement. Vérifiez les informations et renvoyez-les.", "cc_login": "Connectez-vous d'abord pour que je sache quel compte débloquer.", "cc_err": "Envoi impossible. Veuillez réessayer.", "club_broken": "Vous avez manqué un jour, votre série de {n} a donc été réinitialisée. Pointez aujourd'hui pour repartir du jour 1.", "club_keep": "Pointez aujourd'hui pour garder votre série.", "club_best": "Plus longue série : {n} jours", "prep_break": "Préparation & accueil", "phone_note_title": "Pensé d'abord pour l'ordinateur, volontairement", "phone_note_text": "Ép Study Room fonctionne sur téléphone, mais il est conçu pour l'ordinateur. Quand vous étudiez ou travaillez, utilisez un ordinateur et rangez votre téléphone : vous resterez concentré plus longtemps. Gardez le téléphone pour consulter le planning ou cocher une tâche.", "phone_note_ok": "Compris"},
    es:{"cc_msg_label": "Mensaje para mí (opcional)", "cc_msg_ph": "¿Algo que deba saber?", "pass_show": "Mostrar contraseña", "pass_hide": "Ocultar contraseña", "stream_replay": "No hay directo ahora, mostrando el último vídeo.", "watch_check_live": "Comprobar si hay un directo", "todo_progress": "{d}/{n} hechas", "todo_clear": "Borrar las completadas", "todo_cur": "Enfocarme en esta", "todo_cur_now": "Enfocado en", "todo_pomos": "Sesiones de enfoque terminadas en esta tarea", "don_mail_label": "Tu correo (se usa como concepto de la transferencia)", "pay_mail_hint": "Usa tu correo como concepto de la transferencia, tal como se muestra. Algunos bancos quitan símbolos como @ o . o acortan los conceptos largos; no pasa nada, identifico tu pago por las letras y el importe.", "comp_vnd_mail": "Usa el correo de tu cuenta como concepto de la transferencia, tal como se muestra. Algunos bancos quitan símbolos como @ o . o acortan los conceptos largos; no pasa nada, identifico tu pago por las letras. Luego pulsa «Ya pagué» más abajo.", "new_focus_title": "Novedad: tu planificador ya está en la sala de enfoque", "new_focus_text": "Las tareas de hoy de tu planificador aparecen bajo tu lista de tareas, y al marcarlas aquí también se marcan en el planificador. El botón de calendario de una tarea la mueve al planificador de hoy.", "new_tease_title": "Planea tu semana, marca lo hecho y mira tu rendimiento", "new_tease_text": "Un planificador semanal con metas diarias, recordatorios con sonido y una revisión semanal amable. Puedes verlo en vista previa sin comprar un plan.", "new_tease_link": "Ver el planificador", "new_pl_title": "Novedades de tu planificador", "new_pl_text": "Un sonido cuando salta un recordatorio, un botón para recuperar las tareas que moviste a la semana siguiente, una lista por día más simple en el móvil, y las tareas de hoy también se ven en la sala de enfoque.", "focus_pl_title": "Hoy en tu planificador", "focus_pl_open": "Abrir el planificador", "focus_pl_empty": "No hay nada planeado para hoy en tu planificador.", "todo_to_pl": "Mover al planificador de hoy", "todo_to_pl_done": "Movido al planificador de hoy.", "comp_perk4": "Tu propio planificador semanal privado (Plan semanal) con revisión semanal automática", "club_load_fail": "No se pudo cargar tu viaje.", "club_retry": "Intentar de nuevo", "nav_planner": "Plan semanal", "cc_title": "¿Ya pagaste?", "cc_sub": "Avísame aquí para que pueda desbloquear el Planificador en tu cuenta. Reviso los mensajes nuevos todos los días.", "cc_btn": "Ya pagué", "cc_renew": "Renovar", "cc_method": "Pagué con", "cc_m_kofi": "Ko-fi", "cc_m_bank": "Transferencia bancaria", "cc_m_paypal": "PayPal", "cc_m_other": "Otro", "cc_note_label": "Tu nombre en Ko-fi o la nota de la transferencia", "comp_pay_vn": "Pagar en VND (transferencia bancaria)", "comp_pay_kofi": "USD (Ko-fi / PayPal)", "comp_vnd_amt": "Acompañante, por mes: {a}", "comp_vnd_sum": "Monto (VND)", "comp_vnd_login": "Inicia sesión para obtener tu propia nota de transferencia.", "comp_vnd_hint": "Mantén la nota de la transferencia exactamente como aparece y luego toca \"Ya pagué\" más abajo para que pueda desbloquear tu planificador.", "comp_plan_1": "1 mes", "comp_plan_3": "3 meses", "comp_plan_12": "12 meses", "comp_save": "ahorra {p}%", "cc_months": "¿Por cuántos meses pagaste?", "don_bonus": "Desde {p}: también recibes 1 mes como acompañante (sin renovación automática). Después de pagar, toca \"Ya pagué\" en el cuadro de Acompañantes.", "comp_pay_prepaid": "Pagar {a} una sola vez con PayPal", "comp_usd_note1": "Membresía de Ko-fi: se renueva cada mes y puedes cancelarla cuando quieras en Ko-fi.", "comp_usd_note": "Un solo pago, sin renovación automática. Luego toca \"Ya pagué\" más abajo y escribe el nombre o el correo que usaste en tu pago.", "cc_note_ph": "Para poder encontrar tu pago", "cc_note_req": "Por favor, completa este campo para que pueda revisar tu pago.", "cc_send": "Enviar", "cc_sent": "Enviado. Desbloquearé tu Planificador pronto.", "cc_pending": "Enviado el {d}. Esperando confirmación. El Planificador se desbloquea aquí en cuanto lo apruebe.", "cc_active": "Eres acompañante hasta el {d}.", "cc_active_open": "Eres acompañante.", "cc_rejected": "No pude encontrar ese pago. Revisa los datos y envíalos de nuevo.", "cc_login": "Inicia sesión primero para que sepa qué cuenta desbloquear.", "cc_err": "No se pudo enviar. Inténtalo de nuevo.", "club_broken": "Te saltaste un día, así que tu racha de {n} se reinició. Haz tu registro hoy para empezar de nuevo desde el día 1.", "club_keep": "Haz tu registro hoy para mantener tu racha.", "club_best": "Racha más larga: {n} días", "prep_break": "Preparación y saludo", "phone_note_title": "Pensada primero para el ordenador, a propósito", "phone_note_text": "Ép Study Room funciona en el móvil, pero está diseñada para el ordenador. Cuando estudies o trabajes, usa el ordenador y guarda el móvil: te ayudará a concentrarte durante más tiempo. Usa el móvil solo para echar un vistazo al horario o marcar una tarea.", "phone_note_ok": "Entendido"}
  };
  Object.keys(X).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], X[l]); });
  /* Hành trình trăng: chặng, huy hiệu, danh hiệu */
  const MJ = {
    hi:{"mj_stage": "चरण {n}", "mj_cal": "चरण {n} · दिन {a}–{b}", "mj_shelf": "बैज", "mj_locked": "{n} दिन", "mj_unlocked": "नया बैज: {name}", "mj_title": "उपाधि: {name}", "mj_next": "“{name}” तक {n} दिन और", "mj_full_plus": "+1 पूर्णिमा! अगला चरण कल से शुरू होगा।", "mj_how4": "30वें दिन के बाद चाँद अगले चरण के लिए फिर भरता है। हर 30 दिन पर आपके संग्रह में एक पूर्णिमा जुड़ती है, और लंबी स्ट्रीक नए बैज खोलती है।", "club_full_sub": "30 दिन चेक-इन पूरे हुए। जारी रखें: अगला चरण कल से शुरू होगा।", "mj_3": "पहली किरण", "mj_7": "अर्धचंद्र", "mj_14": "आधा चाँद", "mj_21": "बढ़ता चाँद", "mj_30": "पूर्णिमा", "mj_60": "तारों की रोशनी", "mj_100": "टूटता तारा", "mj_200": "आकाशगंगा", "mj_365": "चाँद का रखवाला"},
    ja:{"mj_stage": "ステージ {n}", "mj_cal": "ステージ {n} · {a}〜{b}日目", "mj_shelf": "バッジ", "mj_locked": "{n}日", "mj_unlocked": "新しいバッジ: {name}", "mj_title": "称号: {name}", "mj_next": "「{name}」まであと{n}日", "mj_full_plus": "満月 +1！次のステージは明日から始まります。", "mj_how4": "30日を過ぎると、月は次のステージに向けてまた満ちていきます。30日ごとにコレクションの満月が1つ増え、連続日数が伸びるほど新しいバッジが開きます。", "club_full_sub": "30日間のチェックインを達成しました。このまま続けましょう。次のステージは明日からです。", "mj_3": "最初の光", "mj_7": "三日月", "mj_14": "半月", "mj_21": "満ちていく月", "mj_30": "満月", "mj_60": "星明かり", "mj_100": "流れ星", "mj_200": "銀河", "mj_365": "月の守り人"},
    ko:{"mj_stage": "단계 {n}", "mj_cal": "단계 {n} · {a}~{b}일째", "mj_shelf": "배지", "mj_locked": "{n}일", "mj_unlocked": "새 배지: {name}", "mj_title": "칭호: {name}", "mj_next": "“{name}”까지 {n}일 남았어요", "mj_full_plus": "보름달 +1! 다음 단계는 내일부터 시작돼요.", "mj_how4": "30일이 지나면 달이 다음 단계를 위해 다시 차오릅니다. 30일마다 컬렉션에 보름달이 하나씩 늘고, 연속 기록이 길어질수록 새 배지가 열려요.", "club_full_sub": "30일 체크인을 마쳤어요. 계속 이어가세요. 다음 단계는 내일부터예요.", "mj_3": "첫 빛", "mj_7": "초승달", "mj_14": "반달", "mj_21": "차오르는 달", "mj_30": "보름달", "mj_60": "별빛", "mj_100": "별똥별", "mj_200": "은하수", "mj_365": "달의 수호자"},
    zh:{"mj_stage": "第 {n} 阶段", "mj_cal": "第 {n} 阶段 · 第 {a}–{b} 天", "mj_shelf": "徽章", "mj_locked": "{n} 天", "mj_unlocked": "新徽章：{name}", "mj_title": "称号：{name}", "mj_next": "距离“{name}”还有 {n} 天", "mj_full_plus": "满月 +1！下一阶段明天开始。", "mj_how4": "过了第 30 天，月亮会为下一阶段重新圆起来。每满 30 天，你的收藏里就多一轮满月，连续天数越长，越能解锁新徽章。", "club_full_sub": "已完成 30 天打卡。继续加油：下一阶段明天开始。", "mj_3": "第一缕光", "mj_7": "新月", "mj_14": "半月", "mj_21": "渐盈月", "mj_30": "满月", "mj_60": "星光", "mj_100": "流星", "mj_200": "银河", "mj_365": "守月人"},
    fr:{"mj_stage": "Étape {n}", "mj_cal": "Étape {n} · jours {a}–{b}", "mj_shelf": "Badges", "mj_locked": "{n} jours", "mj_unlocked": "Nouveau badge : {name}", "mj_title": "Titre : {name}", "mj_next": "Encore {n} jours pour « {name} »", "mj_full_plus": "+1 pleine lune ! La prochaine étape commence demain.", "mj_how4": "Après le jour 30, la lune se remplit à nouveau pour l’étape suivante. Tous les 30 jours, une pleine lune s’ajoute à votre collection, et les séries plus longues débloquent de nouveaux badges.", "club_full_sub": "30 jours de pointage terminés. Continuez : la prochaine étape commence demain.", "mj_3": "Première lueur", "mj_7": "Croissant", "mj_14": "Demi-lune", "mj_21": "Lune montante", "mj_30": "Pleine lune", "mj_60": "Lumière d’étoile", "mj_100": "Étoile filante", "mj_200": "Galaxie", "mj_365": "Gardien de la lune"},
    es:{"mj_stage": "Etapa {n}", "mj_cal": "Etapa {n} · días {a}–{b}", "mj_shelf": "Insignias", "mj_locked": "{n} días", "mj_unlocked": "Nueva insignia: {name}", "mj_title": "Título: {name}", "mj_next": "{n} días más para «{name}»", "mj_full_plus": "¡+1 luna llena! Tu próxima etapa empieza mañana.", "mj_how4": "Pasado el día 30, la luna se vuelve a llenar para la siguiente etapa. Cada 30 días se suma una luna llena a tu colección, y las rachas más largas desbloquean nuevas insignias.", "club_full_sub": "30 días registrados. Sigue así: la próxima etapa empieza mañana.", "mj_3": "Primera luz", "mj_7": "Creciente", "mj_14": "Media luna", "mj_21": "Luna creciente", "mj_30": "Luna llena", "mj_60": "Luz de estrellas", "mj_100": "Estrella fugaz", "mj_200": "Galaxia", "mj_365": "Guardián de la luna"}
  };
  Object.keys(MJ).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], MJ[l]); });
  /* Hành trình trăng: ưu đãi mốc 60 ngày */
  const MR = {
    hi:{"mr_teaser": "{n} दिन पूरे करने पर Companion बनने पर {x} पाएँ।", "mr_title": "मून जर्नी इनाम", "mr_can": "आपने 60 दिन पूरे कर लिए! किसी भी भुगतान तरीके से एक Companion भुगतान पर {x} का बोनस लें। लेने के बाद यह {d} दिन तक मान्य रहेगा।", "mr_claim": "मेरा इनाम लें", "mr_have": "आपके पास {x} का बोनस है, {d} तक मान्य।", "mr_use": "सपोर्ट पेज पर इस्तेमाल करें", "mr_used": "आप यह इनाम इस्तेमाल कर चुके हैं। धन्यवाद!", "mr_expired": "यह इनाम समाप्त हो चुका है।", "mr_note": "हर खाते के लिए एक बार। भुगतान की पुष्टि होने के बाद यह समय आपके Companion प्लान में जुड़ जाता है।", "mr_got": "आपको Companion प्लान पर {x} का बोनस मिला! इसे सपोर्ट पेज पर इस्तेमाल करें।", "mr_banner": "मून जर्नी इनाम: {x}, {d} तक मान्य। भुगतान की पुष्टि होते ही यह अपने-आप जुड़ जाएगा।"},
    ja:{"mr_teaser": "{n}日達成でコンパニオンになると{x}がもらえます。", "mr_title": "ムーンジャーニーの特典", "mr_can": "60日達成おめでとうございます！どの支払い方法でも、コンパニオンのお支払い1回に{x}が追加されます。受け取ってから{d}日間有効です。", "mr_claim": "特典を受け取る", "mr_have": "{x}の特典があります（{d}まで有効）。", "mr_use": "サポートページで使う", "mr_used": "この特典はすでに使用済みです。ありがとうございました！", "mr_expired": "この特典は有効期限が切れました。", "mr_note": "1アカウントにつき1回。お支払いが確認されると、コンパニオンの期間に追加されます。", "mr_got": "コンパニオンプランに{x}の特典を獲得しました！サポートページでお使いください。", "mr_banner": "ムーンジャーニーの特典：{x}（{d}まで有効）。お支払いが確認されると自動で追加されます。"},
    ko:{"mr_teaser": "{n}일을 달성하고 컴패니언이 되면 {x} 혜택을 받아요.", "mr_title": "문 저니 보상", "mr_can": "60일을 달성했어요! 어떤 결제 방법이든 컴패니언 결제 1회에 {x} 혜택을 드려요. 받은 날부터 {d}일간 유효해요.", "mr_claim": "보상 받기", "mr_have": "{x} 혜택이 있어요. {d}까지 유효해요.", "mr_use": "후원 페이지에서 사용하기", "mr_used": "이미 사용한 보상이에요. 감사합니다!", "mr_expired": "이 보상은 기간이 만료되었어요.", "mr_note": "계정당 1회 사용할 수 있어요. 결제가 확인되면 컴패니언 기간에 자동으로 더해져요.", "mr_got": "컴패니언 플랜에 {x} 혜택을 받았어요! 후원 페이지에서 사용하세요.", "mr_banner": "문 저니 보상: {x}, {d}까지 유효해요. 결제가 확인되면 자동으로 더해져요."},
    zh:{"mr_teaser": "连续打卡 {n} 天，成为陪伴者时可获赠 {x}。", "mr_title": "月亮之旅奖励", "mr_can": "你已达到 60 天！任意付款方式支付一次陪伴者套餐，即可获赠 {x}，领取后 {d} 天内有效。", "mr_claim": "领取奖励", "mr_have": "你有一份 {x} 的赠礼，有效期至 {d}。", "mr_use": "在支持页面使用", "mr_used": "你已使用过这份奖励，谢谢！", "mr_expired": "这份奖励已过期。", "mr_note": "每个账号限用一次。付款确认后，赠送时长会自动加到你的陪伴者套餐中。", "mr_got": "你获得了陪伴者套餐赠送的 {x}！请在支持页面使用。", "mr_banner": "月亮之旅奖励：{x}，有效期至 {d}。付款确认后自动加上。"},
    fr:{"mr_teaser": "Atteignez {n} jours pour recevoir {x} en devenant Compagnon.", "mr_title": "Récompense Parcours lunaire", "mr_can": "Vous avez atteint 60 jours ! Recevez {x} sur un paiement Compagnon, quel que soit le moyen de paiement. Valable {d} jours après la réception.", "mr_claim": "Réclamer ma récompense", "mr_have": "Vous avez {x} en attente, valable jusqu'au {d}.", "mr_use": "L’utiliser sur la page Soutien", "mr_used": "Vous avez déjà utilisé cette récompense. Merci !", "mr_expired": "Cette récompense a expiré.", "mr_note": "Une seule utilisation par compte. Le temps est ajouté à votre formule Compagnon une fois votre paiement confirmé.", "mr_got": "Vous avez gagné {x} sur votre formule Compagnon ! Utilisez-le sur la page Soutien.", "mr_banner": "Récompense Parcours lunaire : {x}, valable jusqu'au {d}. Ajouté automatiquement une fois votre paiement confirmé."},
    es:{"mr_teaser": "Llega a {n} días para recibir {x} al hacerte Compañero.", "mr_title": "Recompensa del Viaje lunar", "mr_can": "¡Llegaste a 60 días! Recibe {x} en un pago de Compañero, con cualquier método de pago. Es válido durante {d} días tras reclamarlo.", "mr_claim": "Reclamar mi recompensa", "mr_have": "Tienes {x} esperando, válido hasta el {d}.", "mr_use": "Usarlo en la página de Apoyo", "mr_used": "Ya usaste esta recompensa. ¡Gracias!", "mr_expired": "Esta recompensa ha caducado.", "mr_note": "Un uso por cuenta. El tiempo se añade a tu plan de Compañero cuando se confirma tu pago.", "mr_got": "¡Ganaste {x} en tu plan de Compañero! Úsalo en la página de Apoyo.", "mr_banner": "Recompensa del Viaje lunar: {x}, válido hasta el {d}. Se añade automáticamente cuando se confirma tu pago."}
  };
  Object.keys(MR).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], MR[l]); });
  /* Companions: ngày hết hạn và gia hạn thêm (chỉ mở gần ngày hết hạn) */
  const CR = {
    hi:{"cc_renew_pending":"नवीनीकरण अनुरोध {d} को भेजा गया, पुष्टि की प्रतीक्षा है। मंज़ूरी के बाद नई समाप्ति तिथि यहाँ दिखेगी।","cc_renew": "और अवधि बढ़ाएँ", "cc_plan_title": "आपका Companion प्लान", "cc_until": "आपका प्लान {d} तक सक्रिय है ({n} दिन बाकी)।", "cc_until_today": "आपका प्लान आज ({d}) समाप्त हो रहा है।", "cc_renew_hint": "नवीनीकरण के नए महीने {d} के बाद जुड़ते हैं, इसलिए आपका कोई दिन नहीं घटता।", "cc_renew_from": "आप {d} से नवीनीकरण कर सकते हैं, यानी प्लान खत्म होने से {n} दिन पहले।"},
    ja:{"cc_renew_pending":"{d}に延長を申請しました。確認をお待ちください。承認後、新しい終了日がここに表示されます。","cc_renew": "期間を延長する", "cc_plan_title": "あなたのコンパニオンプラン", "cc_until": "プランは{d}まで有効です(残り{n}日)。", "cc_until_today": "プランは本日({d})で終了します。", "cc_renew_hint": "延長した月は{d}の翌日から加算されるので、日数が無駄になりません。", "cc_renew_from": "延長は{d}から、終了の{n}日前からできます。"},
    ko:{"cc_renew_pending":"{d}에 연장 요청을 보냈어요. 확인을 기다리는 중이에요. 승인되면 새 종료일이 여기에 표시돼요.","cc_renew": "기간 연장하기", "cc_plan_title": "내 컴패니언 플랜", "cc_until": "플랜은 {d}까지 유효해요 ({n}일 남음).", "cc_until_today": "플랜이 오늘({d}) 끝나요.", "cc_renew_hint": "연장한 기간은 {d} 다음 날부터 더해지니 하루도 손해 보지 않아요.", "cc_renew_from": "{d}부터, 즉 종료 {n}일 전부터 연장할 수 있어요."},
    zh:{"cc_renew_pending":"已于 {d} 提交续期申请，正在等待确认。通过后新的到期日会显示在这里。","cc_renew": "续期", "cc_plan_title": "你的陪伴者套餐", "cc_until": "你的套餐有效期至 {d}（还剩 {n} 天）。", "cc_until_today": "你的套餐今天（{d}）到期。", "cc_renew_hint": "续期的月份会从 {d} 之后接着计算，不会浪费任何一天。", "cc_renew_from": "你可以从 {d} 起续期，即到期前 {n} 天。"},
    fr:{"cc_renew_pending":"Demande de prolongation envoyée le {d}, en attente de confirmation. La nouvelle date de fin s'affichera ici après validation.","cc_renew": "Prolonger", "cc_plan_title": "Votre formule Compagnon", "cc_until": "Votre formule est active jusqu'au {d} ({n} jours restants).", "cc_until_today": "Votre formule se termine aujourd'hui ({d}).", "cc_renew_hint": "Les mois ajoutés commencent après le {d}, vous ne perdez donc aucun jour.", "cc_renew_from": "Vous pourrez prolonger à partir du {d}, soit {n} jours avant la fin."},
    es:{"cc_renew_pending":"Solicitud de ampliación enviada el {d}, pendiente de confirmación. La nueva fecha de fin aparecerá aquí cuando la apruebe.","cc_renew": "Ampliar", "cc_plan_title": "Tu plan de Compañero", "cc_until": "Tu plan está activo hasta el {d} (quedan {n} días).", "cc_until_today": "Tu plan termina hoy ({d}).", "cc_renew_hint": "Los meses nuevos se suman después del {d}, así que no pierdes ningún día.", "cc_renew_from": "Podrás ampliarlo desde el {d}, es decir, {n} días antes de que termine."}
  };
  Object.keys(CR).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], CR[l]); });
  /* Khuyến mãi: tặng thêm tháng khi thành Người đồng hành */
  const PQ = {
    hi:{"promo_banner": "{name}: Companion बनें और बोनस समय मुफ़्त पाएँ। {parts}।", "promo_plan3": "3 महीने का प्लान: +{x}", "promo_plan12": "12 महीने का प्लान: +{x}", "promo_m1": "1 महीना मुफ़्त", "promo_mn": "{n} महीने मुफ़्त", "promo_chip1": "+1 महीना मुफ़्त", "promo_chipn": "+{n} महीने मुफ़्त", "promo_default": "विशेष ऑफ़र", "promo_until": " {d} को समाप्त।"},
    ja:{"promo_banner": "{name}：コンパニオンになると、無料で期間が延長されます。{parts}。", "promo_plan3": "3か月プラン：+{x}", "promo_plan12": "12か月プラン：+{x}", "promo_m1": "1か月無料", "promo_mn": "{n}か月無料", "promo_chip1": "+1か月無料", "promo_chipn": "+{n}か月無料", "promo_default": "特別オファー", "promo_until": " {d}まで。"},
    ko:{"promo_banner": "{name}: 컴패니언이 되면 보너스 기간을 무료로 드려요. {parts}.", "promo_plan3": "3개월 플랜: +{x}", "promo_plan12": "12개월 플랜: +{x}", "promo_m1": "1개월 무료", "promo_mn": "{n}개월 무료", "promo_chip1": "+1개월 무료", "promo_chipn": "+{n}개월 무료", "promo_default": "특별 혜택", "promo_until": " {d}까지."},
    zh:{"promo_banner": "{name}：成为陪伴者，免费赠送额外时长。{parts}。", "promo_plan3": "3 个月套餐：+{x}", "promo_plan12": "12 个月套餐：+{x}", "promo_m1": "1 个月免费", "promo_mn": "{n} 个月免费", "promo_chip1": "+1 个月免费", "promo_chipn": "+{n} 个月免费", "promo_default": "特别优惠", "promo_until": " {d} 结束。"},
    fr:{"promo_banner": "{name} : devenez Compagnon et recevez du temps offert. {parts}.", "promo_plan3": "Formule 3 mois : +{x}", "promo_plan12": "Formule 12 mois : +{x}", "promo_m1": "1 mois offert", "promo_mn": "{n} mois offerts", "promo_chip1": "+1 mois offert", "promo_chipn": "+{n} mois offerts", "promo_default": "Offre spéciale", "promo_until": " Se termine le {d}."},
    es:{"promo_banner": "{name}: hazte Compañero y recibe tiempo extra gratis. {parts}.", "promo_plan3": "Plan de 3 meses: +{x}", "promo_plan12": "Plan de 12 meses: +{x}", "promo_m1": "1 mes gratis", "promo_mn": "{n} meses gratis", "promo_chip1": "+1 mes gratis", "promo_chipn": "+{n} meses gratis", "promo_default": "Oferta especial", "promo_until": " Termina el {d}."}
  };
  Object.keys(PQ).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], PQ[l]); });
})();

/* ---------- nhắc giờ live (nút chuông) ---------- */
(function () {
  const LRT = {
    en:{ lr_title:"Live reminders", lr_next:"Next live: {d}", lr_none:"No upcoming live on the schedule yet.", lr_on:"Remind me", lr_test:"Test", lr_test_body:"This is how the live reminder sounds.",
      lr_perm_ok:"Browser notifications are on: you get a pop-up even when this tab is in the background.", lr_perm_ask:"Allow notifications", lr_perm_ask_note:"Allow notifications to get a pop-up while this tab is in the background.",
      lr_perm_denied:"Your browser blocks notifications for this site, so I will remind you inside the page with a chime. You can allow them from the icon next to the address bar.",
      lr_perm_none:"This browser has no web notifications (on iPhone they only work for sites added to the Home Screen), so I will remind you inside the page with a chime.",
      lr_tap:"Tap anywhere on the page once so the chime can play (browsers mute sound until you do).",
      lr_limit:"Reminders work while this site is open in a tab, even in the background. To be reminded when the site is closed, add the live to your calendar:",
      lr_gcal:"Google Calendar", lr_ics:"Calendar file (.ics)", lr_soon_t:"Live in {n} min", lr_soon_b:"{t} starts at {s}. Get your desk ready!", lr_on_toast:"🔔 Live reminder on", lr_off_toast:"Live reminder off", lr_cal_title:"Study With Me live" },
    vi:{ lr_title:"Nhắc giờ live", lr_next:"Buổi live tới: {d}", lr_none:"Lịch chưa có buổi live sắp tới.", lr_on:"Nhắc tôi", lr_test:"Nghe thử", lr_test_body:"Chuông nhắc live sẽ kêu như thế này.",
      lr_perm_ok:"Đã bật thông báo của trình duyệt: bạn nhận nhắc cả khi tab này đang chạy nền.", lr_perm_ask:"Cho phép thông báo", lr_perm_ask_note:"Cho phép thông báo để nhận nhắc cả khi tab này đang chạy nền.",
      lr_perm_denied:"Trình duyệt đang chặn thông báo của trang này, nên mình sẽ nhắc ngay trong trang kèm chuông. Bạn có thể cho phép lại ở biểu tượng cạnh thanh địa chỉ.",
      lr_perm_none:"Trình duyệt này không có thông báo web (trên iPhone chỉ có khi thêm trang ra Màn hình chính), nên mình sẽ nhắc ngay trong trang kèm chuông.",
      lr_tap:"Chạm vào trang một lần để chuông kêu được (trình duyệt tắt tiếng cho tới khi bạn chạm).",
      lr_limit:"Nhắc chạy khi web còn mở trong một tab, kể cả tab nền. Muốn được nhắc cả khi đã tắt web, hãy thêm buổi live vào lịch:",
      lr_gcal:"Google Calendar", lr_ics:"File lịch (.ics)", lr_soon_t:"Còn {n} phút nữa lên live", lr_soon_b:"{t} bắt đầu lúc {s}. Chuẩn bị bàn học nhé!", lr_on_toast:"🔔 Đã bật nhắc giờ live", lr_off_toast:"Đã tắt nhắc giờ live", lr_cal_title:"Live Study With Me" },
    hi:{ lr_title:"लाइव रिमाइंडर", lr_next:"अगला लाइव: {d}", lr_none:"शेड्यूल में अभी कोई आगामी लाइव नहीं है।", lr_on:"मुझे याद दिलाएँ", lr_test:"सुनें", lr_test_body:"लाइव रिमाइंडर ऐसा सुनाई देगा।",
      lr_perm_ok:"ब्राउज़र सूचनाएँ चालू हैं: टैब बैकग्राउंड में होने पर भी आपको सूचना मिलेगी।", lr_perm_ask:"सूचनाओं की अनुमति दें", lr_perm_ask_note:"टैब बैकग्राउंड में होने पर भी सूचना पाने के लिए अनुमति दें।",
      lr_perm_denied:"आपका ब्राउज़र इस साइट की सूचनाएँ रोक रहा है, इसलिए मैं पेज के अंदर घंटी के साथ याद दिलाऊँगी। आप पता बार के पास वाले आइकन से अनुमति दे सकते हैं।",
      lr_perm_none:"इस ब्राउज़र में वेब सूचनाएँ नहीं हैं (iPhone पर सिर्फ़ होम स्क्रीन पर जोड़ी गई साइटों के लिए), इसलिए मैं पेज के अंदर घंटी के साथ याद दिलाऊँगी।",
      lr_tap:"घंटी बजने के लिए पेज पर एक बार टैप करें।", lr_limit:"रिमाइंडर तभी काम करता है जब साइट किसी टैब में खुली हो (बैकग्राउंड में भी)। साइट बंद होने पर भी याद दिलाने के लिए लाइव को अपने कैलेंडर में जोड़ें:",
      lr_gcal:"Google Calendar", lr_ics:"कैलेंडर फ़ाइल (.ics)", lr_soon_t:"{n} मिनट में लाइव", lr_soon_b:"{t} {s} बजे शुरू होगा। अपनी डेस्क तैयार करें!", lr_on_toast:"🔔 लाइव रिमाइंडर चालू", lr_off_toast:"लाइव रिमाइंडर बंद", lr_cal_title:"Study With Me लाइव" },
    ja:{ lr_title:"ライブのリマインダー", lr_next:"次のライブ: {d}", lr_none:"予定されているライブはまだありません。", lr_on:"お知らせする", lr_test:"試聴", lr_test_body:"ライブのリマインダーはこの音で鳴ります。",
      lr_perm_ok:"ブラウザ通知がオンです。このタブがバックグラウンドでも通知が届きます。", lr_perm_ask:"通知を許可", lr_perm_ask_note:"通知を許可すると、タブがバックグラウンドでも通知が届きます。",
      lr_perm_denied:"このサイトの通知がブロックされているため、ページ内でチャイムと一緒にお知らせします。アドレスバー横のアイコンから許可できます。",
      lr_perm_none:"このブラウザはWeb通知に対応していません（iPhoneではホーム画面に追加したサイトのみ）。ページ内でチャイムと一緒にお知らせします。",
      lr_tap:"チャイムを鳴らすため、ページを一度タップしてください。", lr_limit:"リマインダーはこのサイトがタブで開いている間（バックグラウンドでも）動作します。閉じていても知らせてほしい場合はカレンダーに追加してください:",
      lr_gcal:"Google カレンダー", lr_ics:"カレンダーファイル (.ics)", lr_soon_t:"あと{n}分でライブ", lr_soon_b:"{t} は {s} に始まります。机の準備をしましょう！", lr_on_toast:"🔔 ライブのお知らせをオンにしました", lr_off_toast:"ライブのお知らせをオフにしました", lr_cal_title:"Study With Me ライブ" },
    ko:{ lr_title:"라이브 알림", lr_next:"다음 라이브: {d}", lr_none:"예정된 라이브가 아직 없습니다.", lr_on:"알림 받기", lr_test:"미리 듣기", lr_test_body:"라이브 알림은 이렇게 울립니다.",
      lr_perm_ok:"브라우저 알림이 켜져 있어 탭이 백그라운드에 있어도 알림을 받습니다.", lr_perm_ask:"알림 허용", lr_perm_ask_note:"알림을 허용하면 탭이 백그라운드에 있어도 알림을 받습니다.",
      lr_perm_denied:"브라우저가 이 사이트의 알림을 차단하고 있어 페이지 안에서 차임과 함께 알려 드릴게요. 주소창 옆 아이콘에서 허용할 수 있습니다.",
      lr_perm_none:"이 브라우저는 웹 알림을 지원하지 않습니다(iPhone은 홈 화면에 추가한 사이트만). 페이지 안에서 차임과 함께 알려 드릴게요.",
      lr_tap:"차임이 울리도록 페이지를 한 번 탭해 주세요.", lr_limit:"알림은 이 사이트가 탭에 열려 있을 때(백그라운드 포함) 작동합니다. 사이트를 닫아도 알림을 받으려면 캘린더에 추가하세요:",
      lr_gcal:"Google 캘린더", lr_ics:"캘린더 파일 (.ics)", lr_soon_t:"{n}분 후 라이브", lr_soon_b:"{t}이(가) {s}에 시작합니다. 책상을 준비하세요!", lr_on_toast:"🔔 라이브 알림 켜짐", lr_off_toast:"라이브 알림 꺼짐", lr_cal_title:"Study With Me 라이브" },
    zh:{ lr_title:"直播提醒", lr_next:"下一场直播：{d}", lr_none:"日程中暂无即将开始的直播。", lr_on:"提醒我", lr_test:"试听", lr_test_body:"直播提醒的铃声就是这样。",
      lr_perm_ok:"浏览器通知已开启：即使标签页在后台也会收到提醒。", lr_perm_ask:"允许通知", lr_perm_ask_note:"允许通知后，标签页在后台时也能收到提醒。",
      lr_perm_denied:"浏览器已屏蔽本站通知，我会在页面内用铃声提醒你。可在地址栏旁的图标中重新允许。",
      lr_perm_none:"此浏览器不支持网页通知（iPhone 仅限添加到主屏幕的网站），我会在页面内用铃声提醒你。",
      lr_tap:"请点一下页面，铃声才能播放。", lr_limit:"提醒只在本网站的标签页打开时有效（后台也可以）。想在关闭网站后也收到提醒，请把直播加入日历：",
      lr_gcal:"Google 日历", lr_ics:"日历文件 (.ics)", lr_soon_t:"{n} 分钟后开播", lr_soon_b:"{t} 将于 {s} 开始，准备好书桌吧！", lr_on_toast:"🔔 已开启直播提醒", lr_off_toast:"已关闭直播提醒", lr_cal_title:"Study With Me 直播" },
    fr:{ lr_title:"Rappels de live", lr_next:"Prochain live : {d}", lr_none:"Aucun live prévu pour le moment.", lr_on:"Me prévenir", lr_test:"Tester", lr_test_body:"Voici le son du rappel de live.",
      lr_perm_ok:"Les notifications du navigateur sont activées : vous êtes prévenu même si cet onglet est en arrière-plan.", lr_perm_ask:"Autoriser les notifications", lr_perm_ask_note:"Autorisez les notifications pour être prévenu quand cet onglet est en arrière-plan.",
      lr_perm_denied:"Votre navigateur bloque les notifications de ce site : je vous préviendrai dans la page avec un carillon. Vous pouvez les autoriser via l'icône près de la barre d'adresse.",
      lr_perm_none:"Ce navigateur ne gère pas les notifications web (sur iPhone, seulement pour les sites ajoutés à l'écran d'accueil) : je vous préviendrai dans la page avec un carillon.",
      lr_tap:"Touchez la page une fois pour que le carillon puisse sonner.", lr_limit:"Les rappels fonctionnent tant que le site est ouvert dans un onglet (même en arrière-plan). Pour être prévenu site fermé, ajoutez le live à votre agenda :",
      lr_gcal:"Google Agenda", lr_ics:"Fichier agenda (.ics)", lr_soon_t:"Live dans {n} min", lr_soon_b:"{t} commence à {s}. Préparez votre bureau !", lr_on_toast:"🔔 Rappel de live activé", lr_off_toast:"Rappel de live désactivé", lr_cal_title:"Live Study With Me" },
    es:{ lr_title:"Recordatorios del directo", lr_next:"Próximo directo: {d}", lr_none:"Aún no hay directos programados.", lr_on:"Avisarme", lr_test:"Probar", lr_test_body:"Así suena el recordatorio del directo.",
      lr_perm_ok:"Las notificaciones del navegador están activadas: recibirás el aviso aunque esta pestaña esté en segundo plano.", lr_perm_ask:"Permitir notificaciones", lr_perm_ask_note:"Permite las notificaciones para recibir el aviso con la pestaña en segundo plano.",
      lr_perm_denied:"Tu navegador bloquea las notificaciones de este sitio, así que te avisaré dentro de la página con una campana. Puedes permitirlas desde el icono junto a la barra de direcciones.",
      lr_perm_none:"Este navegador no tiene notificaciones web (en iPhone solo para sitios añadidos a la pantalla de inicio), así que te avisaré dentro de la página con una campana.",
      lr_tap:"Toca la página una vez para que la campana pueda sonar.", lr_limit:"Los recordatorios funcionan mientras el sitio esté abierto en una pestaña (también en segundo plano). Para recibir aviso con el sitio cerrado, añade el directo a tu calendario:",
      lr_gcal:"Google Calendar", lr_ics:"Archivo de calendario (.ics)", lr_soon_t:"Directo en {n} min", lr_soon_b:"{t} empieza a las {s}. ¡Prepara tu escritorio!", lr_on_toast:"🔔 Recordatorio activado", lr_off_toast:"Recordatorio desactivado", lr_cal_title:"Directo Study With Me" }
  };
  const LRF = {                                                     // nhắc linh hoạt: nhiều mốc, chọn buổi, kiểu nhắc, âm chuông
    en:{ lr_before:"Remind me before", lr_min:"{n} min", lr_custom_ph:"Other (minutes)", lr_add:"Add", lr_custom_bad:"Enter 1 to 720 minutes", lr_at_start:"When the live starts", lr_which:"Which lives", lr_all:"All lives", lr_pick:"Only ones I pick", lr_pick_none:"No live picked yet. Tick the ones you want a reminder for.", lr_style:"How to remind me", lr_style_both:"Sound + pop-up", lr_style_sound:"Sound only", lr_style_notif:"Pop-up only", lr_tone:"Sound", lr_tone_bell:"Bell", lr_tone_soft:"Soft chime", lr_tone_alarm:"Alarm", lr_vol:"Volume" },
    vi:{ lr_before:"Nhắc trước", lr_min:"{n} phút", lr_custom_ph:"Số phút khác", lr_add:"Thêm", lr_custom_bad:"Nhập từ 1 đến 720 phút", lr_at_start:"Khi bắt đầu live", lr_which:"Nhắc buổi nào", lr_all:"Tất cả buổi", lr_pick:"Buổi tôi chọn", lr_pick_none:"Chưa chọn buổi nào. Tích vào buổi bạn muốn được nhắc.", lr_style:"Kiểu nhắc", lr_style_both:"Chuông + thông báo", lr_style_sound:"Chỉ chuông", lr_style_notif:"Chỉ thông báo", lr_tone:"Âm chuông", lr_tone_bell:"Chuông ngân", lr_tone_soft:"Tiếng nhẹ", lr_tone_alarm:"Báo thức", lr_vol:"Âm lượng" },
    hi:{ lr_before:"पहले याद दिलाएँ", lr_min:"{n} मिनट", lr_custom_ph:"अन्य (मिनट)", lr_add:"जोड़ें", lr_custom_bad:"1 से 720 मिनट दर्ज करें", lr_at_start:"लाइव शुरू होने पर", lr_which:"कौन से लाइव", lr_all:"सभी लाइव", lr_pick:"जो मैं चुनूँ", lr_pick_none:"अभी कोई लाइव नहीं चुना। जिनके लिए रिमाइंडर चाहिए उन्हें टिक करें।", lr_style:"कैसे याद दिलाएँ", lr_style_both:"आवाज़ + सूचना", lr_style_sound:"सिर्फ़ आवाज़", lr_style_notif:"सिर्फ़ सूचना", lr_tone:"आवाज़", lr_tone_bell:"घंटी", lr_tone_soft:"हल्की झंकार", lr_tone_alarm:"अलार्म", lr_vol:"वॉल्यूम" },
    ja:{ lr_before:"事前のお知らせ", lr_min:"{n}分", lr_custom_ph:"その他（分）", lr_add:"追加", lr_custom_bad:"1〜720分で入力してください", lr_at_start:"ライブ開始時", lr_which:"対象のライブ", lr_all:"すべてのライブ", lr_pick:"選んだライブのみ", lr_pick_none:"まだライブが選ばれていません。お知らせしてほしいライブにチェックしてください。", lr_style:"お知らせ方法", lr_style_both:"音＋通知", lr_style_sound:"音のみ", lr_style_notif:"通知のみ", lr_tone:"音", lr_tone_bell:"ベル", lr_tone_soft:"やさしいチャイム", lr_tone_alarm:"アラーム", lr_vol:"音量" },
    ko:{ lr_before:"미리 알림", lr_min:"{n}분", lr_custom_ph:"기타(분)", lr_add:"추가", lr_custom_bad:"1~720분을 입력하세요", lr_at_start:"라이브 시작 시", lr_which:"알림 받을 라이브", lr_all:"모든 라이브", lr_pick:"내가 고른 라이브", lr_pick_none:"아직 고른 라이브가 없습니다. 알림 받을 라이브에 체크하세요.", lr_style:"알림 방식", lr_style_both:"소리 + 알림", lr_style_sound:"소리만", lr_style_notif:"알림만", lr_tone:"소리", lr_tone_bell:"벨", lr_tone_soft:"부드러운 차임", lr_tone_alarm:"알람", lr_vol:"볼륨" },
    zh:{ lr_before:"提前提醒", lr_min:"{n} 分钟", lr_custom_ph:"其他（分钟）", lr_add:"添加", lr_custom_bad:"请输入 1 到 720 分钟", lr_at_start:"直播开始时", lr_which:"提醒哪些直播", lr_all:"全部直播", lr_pick:"仅我选的", lr_pick_none:"还没有选择直播。勾选你想被提醒的直播。", lr_style:"提醒方式", lr_style_both:"铃声 + 通知", lr_style_sound:"仅铃声", lr_style_notif:"仅通知", lr_tone:"铃声", lr_tone_bell:"钟声", lr_tone_soft:"轻柔提示音", lr_tone_alarm:"闹钟", lr_vol:"音量" },
    fr:{ lr_before:"Me prévenir avant", lr_min:"{n} min", lr_custom_ph:"Autre (minutes)", lr_add:"Ajouter", lr_custom_bad:"Entrez de 1 à 720 minutes", lr_at_start:"Au début du live", lr_which:"Quels lives", lr_all:"Tous les lives", lr_pick:"Ceux que je choisis", lr_pick_none:"Aucun live choisi. Cochez ceux pour lesquels vous voulez un rappel.", lr_style:"Type de rappel", lr_style_both:"Son + notification", lr_style_sound:"Son seulement", lr_style_notif:"Notification seulement", lr_tone:"Son", lr_tone_bell:"Cloche", lr_tone_soft:"Carillon doux", lr_tone_alarm:"Alarme", lr_vol:"Volume" },
    es:{ lr_before:"Avisarme antes", lr_min:"{n} min", lr_custom_ph:"Otro (minutos)", lr_add:"Añadir", lr_custom_bad:"Introduce de 1 a 720 minutos", lr_at_start:"Al empezar el directo", lr_which:"Qué directos", lr_all:"Todos", lr_pick:"Solo los que elija", lr_pick_none:"Aún no has elegido ningún directo. Marca los que quieras recordar.", lr_style:"Tipo de aviso", lr_style_both:"Sonido + notificación", lr_style_sound:"Solo sonido", lr_style_notif:"Solo notificación", lr_tone:"Sonido", lr_tone_bell:"Campana", lr_tone_soft:"Timbre suave", lr_tone_alarm:"Alarma", lr_vol:"Volumen" }
  };
  [LRT, LRF].forEach(X => Object.keys(X).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], X[l]); }));
})();

/* Cài web thành ứng dụng (PWA): nút "Cài ứng dụng" + hướng dẫn theo từng thiết bị */
(function () {
  const G = {
    en:{ pwa_title:"App", pwa_install:"Install app", pwa_note:"Open Ép Study Room like an app, in its own window, from your home screen or desktop.", pwa_done:"App installed",
      pwa_ios1:"Tap the Share button (the square with an arrow). In Safari it is in the bottom bar, in Chrome at the top right.", pwa_ios2:"Scroll down and tap \"Add to Home Screen\".", pwa_ios3:"Tap \"Add\". The app appears on your Home Screen.",
      pwa_ios_note:"On iPhone and iPad, live reminder notifications only work when you open the app from the Home Screen (iOS 16.4 or later).",
      pwa_and1:"Tap the menu ⋮ at the top right of the browser.", pwa_and2:"Choose \"Install app\" or \"Add to Home screen\".", pwa_and3:"Confirm. The app appears with your other apps.",
      pwa_desk1:"Click the install icon at the right end of the address bar.", pwa_desk2:"Or open the browser menu ⋮ / … and choose \"Install\" (Chrome: Cast, save and share → Install page as app; Edge: Apps → Install this site as an app).", pwa_desk3:"The app gets its own window and can be pinned to the taskbar or Dock.",
      pwa_mac1:"In Safari on a Mac (Safari 17 or later), open the File menu.", pwa_mac2:"Choose \"Add to Dock\".", pwa_mac3:"Click \"Add\". The app appears in your Dock.",
      pwa_ff:"Firefox on a computer cannot install web apps. Open this page in Chrome or Edge to install it.",
      pwa_update:"The app always loads the latest version of the site, and your account and data stay the same as on the web." },
    vi:{ pwa_title:"Ứng dụng", pwa_install:"Cài ứng dụng", pwa_note:"Mở Ép Study Room như một ứng dụng, có cửa sổ riêng, ngay từ màn hình chính hoặc máy tính.", pwa_done:"Đã cài ứng dụng",
      pwa_ios1:"Bấm nút Chia sẻ (ô vuông có mũi tên). Trên Safari nút này ở thanh dưới, trên Chrome ở góc trên bên phải.", pwa_ios2:"Kéo xuống và chọn \"Thêm vào MH chính\" (Add to Home Screen).", pwa_ios3:"Bấm \"Thêm\". Biểu tượng ứng dụng sẽ hiện trên Màn hình chính.",
      pwa_ios_note:"Trên iPhone và iPad, thông báo nhắc giờ live chỉ hoạt động khi bạn mở ứng dụng từ Màn hình chính (iOS 16.4 trở lên).",
      pwa_and1:"Bấm menu ⋮ ở góc trên bên phải trình duyệt.", pwa_and2:"Chọn \"Cài đặt ứng dụng\" hoặc \"Thêm vào màn hình chính\".", pwa_and3:"Xác nhận. Ứng dụng sẽ hiện cùng các ứng dụng khác.",
      pwa_desk1:"Bấm biểu tượng cài đặt ở cuối thanh địa chỉ.", pwa_desk2:"Hoặc mở menu ⋮ / … của trình duyệt và chọn \"Cài đặt\" (Chrome: Truyền, lưu và chia sẻ → Cài đặt trang dưới dạng ứng dụng; Edge: Ứng dụng → Cài đặt trang web này dưới dạng ứng dụng).", pwa_desk3:"Ứng dụng có cửa sổ riêng và ghim được vào thanh tác vụ hoặc Dock.",
      pwa_mac1:"Trong Safari trên Mac (Safari 17 trở lên), mở menu Tệp (File).", pwa_mac2:"Chọn \"Thêm vào Dock\".", pwa_mac3:"Bấm \"Thêm\". Ứng dụng sẽ hiện trên Dock.",
      pwa_ff:"Firefox trên máy tính chưa cài được ứng dụng web. Bạn mở trang này bằng Chrome hoặc Edge để cài nhé.",
      pwa_update:"Ứng dụng luôn tải bản mới nhất của web, tài khoản và dữ liệu của bạn giữ nguyên như trên web." },
    hi:{ pwa_title:"ऐप", pwa_install:"ऐप इंस्टॉल करें", pwa_note:"Ép Study Room को होम स्क्रीन या कंप्यूटर से, अपनी अलग विंडो में, ऐप की तरह खोलें।", pwa_done:"ऐप इंस्टॉल हो गया",
      pwa_ios1:"शेयर बटन (तीर वाला चौकोर) दबाएँ। Safari में यह नीचे की पट्टी में है, Chrome में ऊपर दाईं ओर।", pwa_ios2:"नीचे स्क्रॉल करें और \"Add to Home Screen\" चुनें।", pwa_ios3:"\"Add\" दबाएँ। ऐप होम स्क्रीन पर दिखेगा।",
      pwa_ios_note:"iPhone और iPad पर लाइव रिमाइंडर सूचनाएँ तभी काम करती हैं जब आप ऐप को होम स्क्रीन से खोलें (iOS 16.4 या नया)।",
      pwa_and1:"ब्राउज़र के ऊपर दाईं ओर मेनू ⋮ दबाएँ।", pwa_and2:"\"Install app\" या \"Add to Home screen\" चुनें।", pwa_and3:"पुष्टि करें। ऐप आपके बाकी ऐप्स के साथ दिखेगा।",
      pwa_desk1:"एड्रेस बार के दाएँ सिरे पर इंस्टॉल आइकन पर क्लिक करें।", pwa_desk2:"या ब्राउज़र मेनू ⋮ / … खोलकर \"Install\" चुनें।", pwa_desk3:"ऐप को अपनी अलग विंडो मिलती है और इसे टास्कबार या Dock पर पिन कर सकते हैं।",
      pwa_mac1:"Mac पर Safari (17 या नया) में File मेनू खोलें।", pwa_mac2:"\"Add to Dock\" चुनें।", pwa_mac3:"\"Add\" दबाएँ। ऐप Dock में दिखेगा।",
      pwa_ff:"कंप्यूटर पर Firefox वेब ऐप इंस्टॉल नहीं कर सकता। इंस्टॉल करने के लिए यह पेज Chrome या Edge में खोलें।",
      pwa_update:"ऐप हमेशा साइट का नया संस्करण लोड करता है, और आपका खाता व डेटा वेब जैसा ही रहता है।" },
    ja:{ pwa_title:"アプリ", pwa_install:"アプリをインストール", pwa_note:"Ép Study Room をホーム画面やパソコンから、専用ウィンドウのアプリとして開けます。", pwa_done:"アプリをインストールしました",
      pwa_ios1:"共有ボタン（矢印付きの四角）をタップします。Safari では下のバー、Chrome では右上にあります。", pwa_ios2:"下にスクロールして「ホーム画面に追加」を選びます。", pwa_ios3:"「追加」をタップすると、ホーム画面にアプリが表示されます。",
      pwa_ios_note:"iPhone・iPad では、ライブのリマインド通知はホーム画面からアプリを開いたときだけ届きます（iOS 16.4 以降）。",
      pwa_and1:"ブラウザ右上のメニュー ⋮ をタップします。", pwa_and2:"「アプリをインストール」または「ホーム画面に追加」を選びます。", pwa_and3:"確認すると、ほかのアプリと一緒に表示されます。",
      pwa_desk1:"アドレスバー右端のインストールアイコンをクリックします。", pwa_desk2:"またはブラウザのメニュー ⋮ / … から「インストール」を選びます。", pwa_desk3:"アプリは専用ウィンドウで開き、タスクバーや Dock に固定できます。",
      pwa_mac1:"Mac の Safari（17 以降）で「ファイル」メニューを開きます。", pwa_mac2:"「Dock に追加」を選びます。", pwa_mac3:"「追加」をクリックすると Dock に表示されます。",
      pwa_ff:"パソコン版 Firefox はウェブアプリをインストールできません。Chrome か Edge でこのページを開いてください。",
      pwa_update:"アプリは常にサイトの最新版を読み込み、アカウントとデータはウェブ版と同じです。" },
    ko:{ pwa_title:"앱", pwa_install:"앱 설치", pwa_note:"Ép Study Room을 홈 화면이나 컴퓨터에서 전용 창의 앱처럼 열 수 있어요.", pwa_done:"앱이 설치되었어요",
      pwa_ios1:"공유 버튼(화살표가 있는 네모)을 누르세요. Safari는 아래쪽 막대, Chrome은 오른쪽 위에 있어요.", pwa_ios2:"아래로 내려 \"홈 화면에 추가\"를 누르세요.", pwa_ios3:"\"추가\"를 누르면 홈 화면에 앱이 생겨요.",
      pwa_ios_note:"iPhone과 iPad에서는 홈 화면에서 앱을 열 때만 라이브 알림을 받을 수 있어요(iOS 16.4 이상).",
      pwa_and1:"브라우저 오른쪽 위의 메뉴 ⋮를 누르세요.", pwa_and2:"\"앱 설치\" 또는 \"홈 화면에 추가\"를 선택하세요.", pwa_and3:"확인하면 다른 앱들과 함께 나타나요.",
      pwa_desk1:"주소 표시줄 오른쪽 끝의 설치 아이콘을 클릭하세요.", pwa_desk2:"또는 브라우저 메뉴 ⋮ / … 에서 \"설치\"를 선택하세요.", pwa_desk3:"앱은 전용 창으로 열리고 작업 표시줄이나 Dock에 고정할 수 있어요.",
      pwa_mac1:"Mac의 Safari(17 이상)에서 파일 메뉴를 여세요.", pwa_mac2:"\"Dock에 추가\"를 선택하세요.", pwa_mac3:"\"추가\"를 클릭하면 Dock에 나타나요.",
      pwa_ff:"컴퓨터용 Firefox는 웹 앱을 설치할 수 없어요. Chrome이나 Edge로 이 페이지를 열어 설치해 주세요.",
      pwa_update:"앱은 항상 사이트의 최신 버전을 불러오고, 계정과 데이터는 웹과 똑같아요." },
    zh:{ pwa_title:"应用", pwa_install:"安装应用", pwa_note:"从主屏幕或电脑上像应用一样打开 Ép Study Room，拥有独立窗口。", pwa_done:"应用已安装",
      pwa_ios1:"点分享按钮（带箭头的方框）。Safari 在底部栏，Chrome 在右上角。", pwa_ios2:"向下滑动，选择「添加到主屏幕」。", pwa_ios3:"点「添加」，应用就会出现在主屏幕上。",
      pwa_ios_note:"在 iPhone 和 iPad 上，只有从主屏幕打开应用时才能收到直播提醒通知（iOS 16.4 及以上）。",
      pwa_and1:"点浏览器右上角的菜单 ⋮。", pwa_and2:"选择「安装应用」或「添加到主屏幕」。", pwa_and3:"确认后，应用会和其他应用一起出现。",
      pwa_desk1:"点击地址栏右侧的安装图标。", pwa_desk2:"或打开浏览器菜单 ⋮ / …，选择「安装」。", pwa_desk3:"应用有独立窗口，可以固定到任务栏或 Dock。",
      pwa_mac1:"在 Mac 的 Safari（17 及以上）中打开「文件」菜单。", pwa_mac2:"选择「添加到程序坞」。", pwa_mac3:"点击「添加」，应用会出现在程序坞中。",
      pwa_ff:"电脑版 Firefox 无法安装网页应用。请用 Chrome 或 Edge 打开此页面进行安装。",
      pwa_update:"应用始终加载网站的最新版本，你的账号和数据与网页版相同。" },
    fr:{ pwa_title:"Application", pwa_install:"Installer l'application", pwa_note:"Ouvrez Ép Study Room comme une application, dans sa propre fenêtre, depuis l'écran d'accueil ou l'ordinateur.", pwa_done:"Application installée",
      pwa_ios1:"Touchez le bouton Partager (le carré avec une flèche). Dans Safari il est en bas, dans Chrome en haut à droite.", pwa_ios2:"Faites défiler et touchez « Sur l'écran d'accueil ».", pwa_ios3:"Touchez « Ajouter ». L'application apparaît sur l'écran d'accueil.",
      pwa_ios_note:"Sur iPhone et iPad, les notifications de rappel du live ne fonctionnent que si vous ouvrez l'application depuis l'écran d'accueil (iOS 16.4 ou plus récent).",
      pwa_and1:"Touchez le menu ⋮ en haut à droite du navigateur.", pwa_and2:"Choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil ».", pwa_and3:"Confirmez. L'application apparaît avec vos autres applications.",
      pwa_desk1:"Cliquez sur l'icône d'installation au bout de la barre d'adresse.", pwa_desk2:"Ou ouvrez le menu ⋮ / … du navigateur et choisissez « Installer ».", pwa_desk3:"L'application a sa propre fenêtre et peut être épinglée à la barre des tâches ou au Dock.",
      pwa_mac1:"Dans Safari sur Mac (Safari 17 ou plus récent), ouvrez le menu Fichier.", pwa_mac2:"Choisissez « Ajouter au Dock ».", pwa_mac3:"Cliquez sur « Ajouter ». L'application apparaît dans le Dock.",
      pwa_ff:"Firefox sur ordinateur ne peut pas installer d'applications web. Ouvrez cette page dans Chrome ou Edge pour l'installer.",
      pwa_update:"L'application charge toujours la dernière version du site, et votre compte et vos données restent les mêmes que sur le web." },
    es:{ pwa_title:"Aplicación", pwa_install:"Instalar la app", pwa_note:"Abre Ép Study Room como una app, en su propia ventana, desde la pantalla de inicio o el ordenador.", pwa_done:"App instalada",
      pwa_ios1:"Toca el botón Compartir (el cuadrado con una flecha). En Safari está en la barra inferior, en Chrome arriba a la derecha.", pwa_ios2:"Desliza y toca «Añadir a pantalla de inicio».", pwa_ios3:"Toca «Añadir». La app aparece en tu pantalla de inicio.",
      pwa_ios_note:"En iPhone y iPad, las notificaciones de aviso del directo solo funcionan si abres la app desde la pantalla de inicio (iOS 16.4 o posterior).",
      pwa_and1:"Toca el menú ⋮ arriba a la derecha del navegador.", pwa_and2:"Elige «Instalar aplicación» o «Añadir a pantalla de inicio».", pwa_and3:"Confirma. La app aparece junto a tus otras apps.",
      pwa_desk1:"Haz clic en el icono de instalar al final de la barra de direcciones.", pwa_desk2:"O abre el menú ⋮ / … del navegador y elige «Instalar».", pwa_desk3:"La app tiene su propia ventana y se puede anclar a la barra de tareas o al Dock.",
      pwa_mac1:"En Safari para Mac (Safari 17 o posterior), abre el menú Archivo.", pwa_mac2:"Elige «Añadir al Dock».", pwa_mac3:"Haz clic en «Añadir». La app aparece en el Dock.",
      pwa_ff:"Firefox en ordenador no puede instalar apps web. Abre esta página en Chrome o Edge para instalarla.",
      pwa_update:"La app siempre carga la última versión del sitio, y tu cuenta y tus datos son los mismos que en la web." }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* ---------- thông báo đẩy khi live (trong bảng chuông) ---------- */
(function () {
  const P = {
    en:{ nh_blocked:"⚠️ Notifications are blocked on this device, so reminders can't reach you. Allow them in the browser or phone settings (steps below).", nh_app:"Tip: install the site as an app so notifications arrive more reliably.", nh_q:"No sound or no notification?", nh_intro:"The site can't see your phone's sound settings. Check these:", nh_and1:"Settings → Notifications → Ép Study Room (or Chrome): allow notifications, choose Alert (not Silent) and turn Sound on.", nh_and2:"Turn off Do not disturb / Sleep mode, and make sure the ringer isn't muted.", nh_and3:"Settings → Apps → Ép Study Room (or Chrome) → Battery → Unrestricted.", nh_ios1:"Add the site to the Home Screen and open it from that icon (iOS 16.4 or later).", nh_ios2:"Settings → Notifications → Ép Study Room: allow notifications and turn Sounds on.", nh_ios3:"Turn off Focus / Do not disturb and the silent switch.", plr_on:"Planner reminders, even with the site closed", plr_note:"Turn on to get a notification about 10 minutes before each task in your Planner starts.", plr_ok:"On: this device gets Planner reminders even with the site closed (they can be a few minutes late).", plr_fg:"On, but this device only reminds you while the site is open. Turn on the notification above to get reminders with the site closed.", plp_on:"Show today's tasks when I leave the site", plp_note:"Turn on to keep today's unfinished tasks quietly (no sound) in your phone's notification shade and lock screen. On a computer, the list shows in the corner when you leave the site.", plp_ok:"On for this device. Today's tasks stay quietly in the notification shade and on the lock screen, and update when you add or tick tasks.", plp_ok_pc:"On for this device. Leave the site or switch to another app to see today's list.", plp_ios:"iPhone/iPad: add this site to your Home Screen and open it from there first.", plp_title:"Today · {n} tasks left", plp_more:"+{n} more", plp_on_toast:"Today's tasks will show when you leave the site", plp_off_toast:"Today's tasks will no longer show outside the site", lr_on:"Chime while the site is open", push_on:"Notify me when live starts, even with the site closed", push_note:"Turn on to get a notification on this device when a scheduled live begins, even if the site or app is closed. It can arrive a few minutes late.",
      push_ok:"On: this device gets a notification when a live begins, even with the site closed (it can be a few minutes late).", push_busy:"Turning on…",
      push_ios:"On iPhone and iPad, add the site to the Home Screen first (iOS 16.4 or later), open it from there, then turn this on.",
      push_unsup:"This browser can't receive notifications while the site is closed. Try Chrome, Edge, Firefox or Safari.",
      push_denied:"Notifications are blocked for this site. Allow them from the icon next to the address bar (or in your phone's settings), then try again.",
      push_err:"Couldn't turn on notifications right now. Check your connection and try again.", push_on_toast:"🔔 Live notifications on", push_off_toast:"Live notifications off" },
    vi:{ nh_blocked:"⚠️ Máy này đang chặn thông báo nên sẽ không nhận được nhắc. Hãy cho phép trong cài đặt trình duyệt hoặc điện thoại (xem các bước bên dưới).", nh_app:"Mẹo: cài web thành ứng dụng để nhận thông báo ổn định hơn.", nh_q:"Không có chuông hoặc không thấy thông báo?", nh_intro:"Web không xem được cài đặt âm thanh của điện thoại. Bạn kiểm tra giúp:", nh_and1:"Cài đặt → Thông báo → Ép Study Room (hoặc Chrome): cho phép thông báo, chọn kiểu Cảnh báo (không chọn Im lặng), bật Âm thanh.", nh_and2:"Tắt Không làm phiền / Chế độ ngủ, và kiểm tra máy không để chế độ im lặng.", nh_and3:"Cài đặt → Ứng dụng → Ép Study Room (hoặc Chrome) → Pin → Không hạn chế.", nh_ios1:"Thêm web ra Màn hình chính và mở từ biểu tượng đó (iOS 16.4 trở lên).", nh_ios2:"Cài đặt → Thông báo → Ép Study Room: cho phép thông báo và bật Âm thanh.", nh_ios3:"Tắt Tập trung / Không làm phiền và gạt nút im lặng bên hông máy.", plr_on:"Nhắc việc Planner, kể cả khi đã đóng web", plr_note:"Bật để được nhắc khoảng 10 phút trước giờ bắt đầu mỗi việc trong Planner.", plr_ok:"Đã bật: máy này nhận nhắc việc cả khi đã đóng web (có thể trễ vài phút).", plr_fg:"Đã bật, nhưng máy này chỉ nhắc khi web đang mở. Bật mục thông báo ở trên để được nhắc cả khi đã đóng web.", plp_on:"Hiện việc hôm nay khi thoát web", plp_note:"Bật để danh sách việc hôm nay chưa xong luôn nằm yên lặng (không chuông) trên thanh thông báo và màn hình khoá của điện thoại. Trên máy tính, danh sách hiện ở góc màn hình khi bạn rời web.", plp_ok:"Đã bật trên máy này. Việc hôm nay nằm yên lặng trên thanh thông báo và màn hình khoá, tự cập nhật khi bạn thêm hoặc tick việc.", plp_ok_pc:"Đã bật trên máy này. Thoát web hoặc chuyển sang ứng dụng khác là thấy danh sách việc hôm nay.", plp_ios:"iPhone/iPad: cần thêm web ra Màn hình chính và mở web từ biểu tượng đó trước.", plp_title:"Hôm nay · còn {n} việc", plp_more:"+{n} việc nữa", plp_on_toast:"Thoát web là sẽ thấy việc hôm nay", plp_off_toast:"Đã tắt hiện việc hôm nay ngoài màn hình", lr_on:"Kêu chuông khi web đang mở", push_on:"Báo khi live bắt đầu, kể cả khi đã đóng web", push_note:"Bật để máy này nhận thông báo khi buổi live theo lịch bắt đầu, kể cả khi đã đóng web hay ứng dụng. Thông báo có thể đến trễ vài phút.",
      push_ok:"Đã bật: máy này sẽ nhận thông báo khi live bắt đầu, kể cả khi đã đóng web (có thể trễ vài phút).", push_busy:"Đang bật…",
      push_ios:"Trên iPhone và iPad, hãy thêm web ra Màn hình chính trước (iOS 16.4 trở lên), mở từ đó rồi bật mục này.",
      push_unsup:"Trình duyệt này không nhận được thông báo khi đã đóng web. Hãy thử Chrome, Edge, Firefox hoặc Safari.",
      push_denied:"Trình duyệt đang chặn thông báo của trang này. Hãy cho phép ở biểu tượng cạnh thanh địa chỉ (hoặc trong Cài đặt của điện thoại) rồi thử lại.",
      push_err:"Chưa bật được thông báo. Kiểm tra mạng rồi thử lại nhé.", push_on_toast:"🔔 Đã bật thông báo live", push_off_toast:"Đã tắt thông báo live" },
    hi:{ nh_blocked:"⚠️ इस डिवाइस पर सूचनाएँ बंद हैं, इसलिए रिमाइंडर नहीं मिलेंगे। ब्राउज़र या फ़ोन की सेटिंग में अनुमति दें (नीचे देखें)।", nh_app:"सुझाव: सूचनाएँ बेहतर पाने के लिए साइट को ऐप की तरह इंस्टॉल करें।", nh_q:"आवाज़ या सूचना नहीं आ रही?", nh_intro:"साइट आपके फ़ोन की आवाज़ सेटिंग नहीं देख सकती। ये जाँचें:", nh_and1:"सेटिंग्स → सूचनाएँ → Ép Study Room (या Chrome): सूचनाएँ चालू करें, Alert चुनें (Silent नहीं), आवाज़ चालू करें।", nh_and2:"Do not disturb / Sleep mode बंद करें और फ़ोन म्यूट न हो।", nh_and3:"सेटिंग्स → ऐप्स → Ép Study Room (या Chrome) → बैटरी → Unrestricted।", nh_ios1:"साइट को होम स्क्रीन पर जोड़ें और वहीं से खोलें (iOS 16.4 या नया)।", nh_ios2:"सेटिंग्स → सूचनाएँ → Ép Study Room: सूचनाएँ और आवाज़ चालू करें।", nh_ios3:"Focus / Do not disturb और साइलेंट स्विच बंद करें।", plr_on:"Planner रिमाइंडर, साइट बंद होने पर भी", plr_note:"Planner के हर काम के शुरू होने से करीब 10 मिनट पहले सूचना पाने के लिए चालू करें।", plr_ok:"चालू: इस डिवाइस को साइट बंद होने पर भी Planner रिमाइंडर मिलेंगे (कुछ मिनट देर हो सकती है)।", plr_fg:"चालू है, पर यह डिवाइस सिर्फ़ साइट खुली होने पर याद दिलाता है। साइट बंद होने पर भी पाने के लिए ऊपर की सूचना चालू करें।", plp_on:"साइट छोड़ने पर आज के काम दिखाएँ", plp_note:"आज के अधूरे काम फ़ोन के सूचना क्षेत्र और लॉक स्क्रीन पर चुपचाप (बिना आवाज़) बनाए रखने के लिए चालू करें। कंप्यूटर पर साइट छोड़ने पर सूची कोने में दिखेगी।", plp_ok:"इस डिवाइस पर चालू है। आज के काम सूचना क्षेत्र और लॉक स्क्रीन पर चुपचाप रहते हैं और काम जोड़ने या टिक करने पर अपडेट होते हैं।", plp_ok_pc:"इस डिवाइस पर चालू है। आज की सूची देखने के लिए साइट छोड़ें या दूसरे ऐप पर जाएँ।", plp_ios:"iPhone/iPad: पहले इस साइट को होम स्क्रीन पर जोड़ें और वहीं से खोलें।", plp_title:"आज · {n} काम बाकी", plp_more:"+{n} और", plp_on_toast:"साइट छोड़ने पर आज के काम दिखेंगे", plp_off_toast:"आज के काम अब साइट के बाहर नहीं दिखेंगे", lr_on:"साइट खुली रहने पर घंटी बजाएँ", push_on:"लाइव शुरू होने पर सूचना दें, साइट बंद होने पर भी", push_note:"चालू करें ताकि तय लाइव शुरू होने पर इस डिवाइस पर सूचना मिले, भले ही साइट या ऐप बंद हो। यह कुछ मिनट देर से आ सकती है।",
      push_ok:"चालू: लाइव शुरू होने पर इस डिवाइस को सूचना मिलेगी, साइट बंद होने पर भी (कुछ मिनट देर हो सकती है)।", push_busy:"चालू हो रहा है…",
      push_ios:"iPhone और iPad पर पहले साइट को होम स्क्रीन पर जोड़ें (iOS 16.4 या नया), वहीं से खोलें, फिर इसे चालू करें।",
      push_unsup:"यह ब्राउज़र साइट बंद होने पर सूचनाएँ नहीं ले सकता। Chrome, Edge, Firefox या Safari आज़माएँ।",
      push_denied:"इस साइट के लिए सूचनाएँ ब्लॉक हैं। पता बार के पास वाले आइकन (या फ़ोन की सेटिंग्स) से अनुमति दें और फिर कोशिश करें।",
      push_err:"अभी सूचनाएँ चालू नहीं हो सकीं। कनेक्शन जाँचें और फिर कोशिश करें।", push_on_toast:"🔔 लाइव सूचनाएँ चालू", push_off_toast:"लाइव सूचनाएँ बंद" },
    ja:{ nh_blocked:"⚠️ この端末では通知がブロックされているため、リマインダーが届きません。ブラウザか端末の設定で許可してください（下の手順）。", nh_app:"ヒント：サイトをアプリとしてインストールすると通知が安定して届きます。", nh_q:"音が鳴らない・通知が来ない？", nh_intro:"サイトからは端末の音の設定を確認できません。次を確認してください：", nh_and1:"設定 → 通知 → Ép Study Room（または Chrome）：通知を許可し、「サイレント」ではなく「アラート」を選び、音をオンに。", nh_and2:"おやすみモード／サイレントモードをオフにし、着信音がミュートでないか確認。", nh_and3:"設定 → アプリ → Ép Study Room（または Chrome）→ 電池 → 制限なし。", nh_ios1:"サイトをホーム画面に追加し、そのアイコンから開く（iOS 16.4 以降）。", nh_ios2:"設定 → 通知 → Ép Study Room：通知を許可し、サウンドをオンに。", nh_ios3:"集中モード／おやすみモードとサイレントスイッチをオフに。", plr_on:"プランナーのリマインダー（サイトを閉じていても）", plr_note:"プランナーの各タスク開始の約10分前に通知を受け取るにはオンにします。", plr_ok:"オン：この端末はサイトを閉じていてもリマインダーを受け取ります（数分遅れることがあります）。", plr_fg:"オンですが、この端末ではサイトを開いている間だけ通知します。閉じていても受け取るには上の通知をオンにしてください。", plp_on:"サイトを離れたら今日のタスクを表示", plp_note:"オンにすると、今日の未完了タスクがスマホの通知エリアとロック画面に静かに（音なしで）表示され続けます。パソコンではサイトを離れたときに画面の隅に表示されます。", plp_ok:"この端末でオンです。今日のタスクが通知エリアとロック画面に静かに表示され、追加やチェックで更新されます。", plp_ok_pc:"この端末でオンです。サイトを離れるか別のアプリに切り替えると今日のリストが見えます。", plp_ios:"iPhone/iPad：先にこのサイトをホーム画面に追加し、そこから開いてください。", plp_title:"今日 · 残り{n}件", plp_more:"ほか{n}件", plp_on_toast:"サイトを離れると今日のタスクが表示されます", plp_off_toast:"今日のタスクをサイトの外に表示しません", lr_on:"サイトを開いている間はチャイムで知らせる", push_on:"ライブ開始時に通知（サイトを閉じていても）", push_note:"オンにすると、予定のライブが始まったときにこの端末へ通知が届きます。サイトやアプリを閉じていても届きますが、数分遅れることがあります。",
      push_ok:"オン：ライブが始まるとこの端末に通知が届きます（サイトを閉じていても。数分遅れることがあります）。", push_busy:"オンにしています…",
      push_ios:"iPhone・iPad では、まずサイトをホーム画面に追加し（iOS 16.4 以降）、そこから開いてからオンにしてください。",
      push_unsup:"このブラウザはサイトを閉じている間の通知を受け取れません。Chrome、Edge、Firefox、Safari をお試しください。",
      push_denied:"このサイトの通知がブロックされています。アドレスバー横のアイコン（またはスマホの設定）から許可して、もう一度お試しください。",
      push_err:"通知をオンにできませんでした。接続を確認してもう一度お試しください。", push_on_toast:"🔔 ライブ通知オン", push_off_toast:"ライブ通知オフ" },
    ko:{ nh_blocked:"⚠️ 이 기기에서 알림이 차단되어 알림을 받을 수 없어요. 브라우저나 휴대폰 설정에서 허용해 주세요(아래 단계).", nh_app:"팁: 사이트를 앱으로 설치하면 알림이 더 안정적으로 와요.", nh_q:"소리가 안 나거나 알림이 안 와요?", nh_intro:"사이트는 휴대폰의 소리 설정을 볼 수 없어요. 다음을 확인하세요:", nh_and1:"설정 → 알림 → Ép Study Room(또는 Chrome): 알림 허용, '무음'이 아닌 '알림'을 선택하고 소리를 켜세요.", nh_and2:"방해 금지 / 수면 모드를 끄고 무음 모드가 아닌지 확인하세요.", nh_and3:"설정 → 애플리케이션 → Ép Study Room(또는 Chrome) → 배터리 → 제한 없음.", nh_ios1:"사이트를 홈 화면에 추가하고 그 아이콘으로 여세요(iOS 16.4 이상).", nh_ios2:"설정 → 알림 → Ép Study Room: 알림 허용과 사운드를 켜세요.", nh_ios3:"집중 모드 / 방해 금지와 무음 스위치를 끄세요.", plr_on:"플래너 알림 (사이트를 닫아도)", plr_note:"플래너의 각 할 일이 시작되기 약 10분 전에 알림을 받으려면 켜세요.", plr_ok:"켜짐: 이 기기는 사이트를 닫아도 플래너 알림을 받아요(몇 분 늦을 수 있어요).", plr_fg:"켜져 있지만 이 기기는 사이트가 열려 있을 때만 알려요. 닫아도 받으려면 위의 알림을 켜세요.", plp_on:"사이트를 나가면 오늘 할 일 보여주기", plp_note:"켜면 오늘 끝나지 않은 할 일이 휴대폰 알림창과 잠금 화면에 조용히(소리 없이) 계속 표시돼요. 컴퓨터에서는 사이트를 떠날 때 화면 구석에 표시돼요.", plp_ok:"이 기기에서 켜져 있어요. 오늘 할 일이 알림창과 잠금 화면에 조용히 표시되고, 추가하거나 체크하면 업데이트돼요.", plp_ok_pc:"이 기기에서 켜져 있어요. 사이트를 나가거나 다른 앱으로 전환하면 오늘 목록이 보여요.", plp_ios:"iPhone/iPad: 먼저 이 사이트를 홈 화면에 추가하고 거기서 열어 주세요.", plp_title:"오늘 · {n}개 남음", plp_more:"+{n}개 더", plp_on_toast:"사이트를 나가면 오늘 할 일이 보여요", plp_off_toast:"오늘 할 일을 사이트 밖에 더 이상 표시하지 않아요", lr_on:"사이트가 열려 있을 때 차임으로 알림", push_on:"라이브 시작 시 알림 (사이트를 닫아도)", push_note:"켜면 예정된 라이브가 시작될 때 이 기기로 알림이 와요. 사이트나 앱을 닫아도 오지만 몇 분 늦을 수 있어요.",
      push_ok:"켜짐: 라이브가 시작되면 이 기기로 알림이 와요 (사이트를 닫아도, 몇 분 늦을 수 있어요).", push_busy:"켜는 중…",
      push_ios:"iPhone과 iPad에서는 먼저 사이트를 홈 화면에 추가하고(iOS 16.4 이상) 거기서 연 다음 켜 주세요.",
      push_unsup:"이 브라우저는 사이트를 닫은 동안 알림을 받을 수 없어요. Chrome, Edge, Firefox 또는 Safari를 사용해 보세요.",
      push_denied:"이 사이트의 알림이 차단되어 있어요. 주소 표시줄 옆 아이콘(또는 휴대폰 설정)에서 허용한 뒤 다시 시도해 주세요.",
      push_err:"지금은 알림을 켜지 못했어요. 연결을 확인하고 다시 시도해 주세요.", push_on_toast:"🔔 라이브 알림 켜짐", push_off_toast:"라이브 알림 꺼짐" },
    zh:{ nh_blocked:"⚠️ 这台设备屏蔽了通知，因此收不到提醒。请在浏览器或手机设置中允许（见下方步骤）。", nh_app:"提示：把网站安装为应用，通知会更稳定。", nh_q:"没有铃声或收不到通知？", nh_intro:"网站无法查看手机的声音设置。请检查：", nh_and1:"设置 → 通知 → Ép Study Room（或 Chrome）：允许通知，选择「提醒」（不要选「静音」），并开启声音。", nh_and2:"关闭勿扰 / 睡眠模式，并确认手机没有静音。", nh_and3:"设置 → 应用 → Ép Study Room（或 Chrome）→ 电池 → 不受限制。", nh_ios1:"把网站添加到主屏幕，并从该图标打开（iOS 16.4 或更高）。", nh_ios2:"设置 → 通知 → Ép Study Room：允许通知并开启声音。", nh_ios3:"关闭专注模式 / 勿扰，以及侧边的静音开关。", plr_on:"计划本提醒（即使关闭网站）", plr_note:"开启后，计划本中每个任务开始前约 10 分钟会收到通知。", plr_ok:"已开启：这台设备即使关闭网站也能收到计划本提醒（可能晚几分钟）。", plr_fg:"已开启，但这台设备只在网站打开时提醒。开启上面的通知即可在关闭网站时也收到。", plp_on:"离开网站时显示今天的任务", plp_note:"开启后，今天未完成的任务会安静地（无声）一直显示在手机通知栏和锁屏上。在电脑上，离开网站时清单会显示在屏幕角落。", plp_ok:"此设备已开启。今天的任务安静地显示在通知栏和锁屏上，添加或勾选任务时会自动更新。", plp_ok_pc:"此设备已开启。离开网站或切换到其他应用即可看到今天的清单。", plp_ios:"iPhone/iPad：请先把网站添加到主屏幕，并从那里打开。", plp_title:"今天 · 还剩 {n} 个任务", plp_more:"还有 {n} 个", plp_on_toast:"离开网站时会显示今天的任务", plp_off_toast:"不再在网站外显示今天的任务", lr_on:"网站打开时响铃提醒", push_on:"直播开始时通知我（即使关闭网站）", push_note:"开启后，排定的直播开始时这台设备会收到通知，即使网站或应用已关闭。通知可能会晚几分钟。",
      push_ok:"已开启：直播开始时这台设备会收到通知，即使网站已关闭（可能晚几分钟）。", push_busy:"正在开启…",
      push_ios:"在 iPhone 和 iPad 上，请先把网站添加到主屏幕（iOS 16.4 及以上），从主屏幕打开后再开启此项。",
      push_unsup:"此浏览器在网站关闭时无法接收通知。请试试 Chrome、Edge、Firefox 或 Safari。",
      push_denied:"此网站的通知已被阻止。请在地址栏旁的图标（或手机设置）中允许后再试。",
      push_err:"暂时无法开启通知。请检查网络后重试。", push_on_toast:"🔔 直播通知已开启", push_off_toast:"直播通知已关闭" },
    fr:{ nh_blocked:"⚠️ Les notifications sont bloquées sur cet appareil, les rappels ne peuvent pas arriver. Autorisez-les dans les réglages du navigateur ou du téléphone (étapes ci-dessous).", nh_app:"Astuce : installez le site comme application pour recevoir les notifications plus sûrement.", nh_q:"Pas de son ou pas de notification ?", nh_intro:"Le site ne voit pas les réglages de son du téléphone. Vérifiez :", nh_and1:"Paramètres → Notifications → Ép Study Room (ou Chrome) : autorisez, choisissez Alerte (pas Silencieux) et activez le son.", nh_and2:"Désactivez Ne pas déranger / Mode Nuit et vérifiez que le téléphone n'est pas en silencieux.", nh_and3:"Paramètres → Applications → Ép Study Room (ou Chrome) → Batterie → Non restreinte.", nh_ios1:"Ajoutez le site à l'écran d'accueil et ouvrez-le depuis cette icône (iOS 16.4 ou plus).", nh_ios2:"Réglages → Notifications → Ép Study Room : autorisez et activez les sons.", nh_ios3:"Désactivez Concentration / Ne pas déranger et le bouton silencieux.", plr_on:"Rappels du planificateur, même site fermé", plr_note:"Activez pour recevoir une notification environ 10 minutes avant chaque tâche du planificateur.", plr_ok:"Activé : cet appareil reçoit les rappels même site fermé (avec parfois quelques minutes de retard).", plr_fg:"Activé, mais cet appareil ne rappelle que lorsque le site est ouvert. Activez la notification ci-dessus pour les recevoir site fermé.", plp_on:"Afficher les tâches du jour quand je quitte le site", plp_note:"Activez pour garder vos tâches du jour non terminées, en silence (sans son), dans les notifications et sur l'écran verrouillé du téléphone. Sur ordinateur, la liste s'affiche dans un coin quand vous quittez le site.", plp_ok:"Activé sur cet appareil. Les tâches du jour restent en silence dans les notifications et sur l'écran verrouillé, et se mettent à jour quand vous ajoutez ou cochez une tâche.", plp_ok_pc:"Activé sur cet appareil. Quittez le site ou passez à une autre appli pour voir la liste du jour.", plp_ios:"iPhone/iPad : ajoutez d'abord ce site à l'écran d'accueil et ouvrez-le depuis là.", plp_title:"Aujourd'hui · {n} tâches restantes", plp_more:"+{n} autres", plp_on_toast:"Les tâches du jour s'afficheront quand vous quitterez le site", plp_off_toast:"Les tâches du jour ne s'afficheront plus hors du site", lr_on:"Carillon quand le site est ouvert", push_on:"Me notifier au début du live, même site fermé", push_note:"Activez pour recevoir une notification sur cet appareil quand un live prévu commence, même si le site ou l'application est fermé. Elle peut arriver avec quelques minutes de retard.",
      push_ok:"Activé : cet appareil reçoit une notification quand un live commence, même site fermé (parfois avec quelques minutes de retard).", push_busy:"Activation…",
      push_ios:"Sur iPhone et iPad, ajoutez d'abord le site à l'écran d'accueil (iOS 16.4 ou plus récent), ouvrez-le depuis là, puis activez cette option.",
      push_unsup:"Ce navigateur ne peut pas recevoir de notifications quand le site est fermé. Essayez Chrome, Edge, Firefox ou Safari.",
      push_denied:"Les notifications sont bloquées pour ce site. Autorisez-les depuis l'icône à côté de la barre d'adresse (ou dans les réglages du téléphone), puis réessayez.",
      push_err:"Impossible d'activer les notifications pour le moment. Vérifiez la connexion et réessayez.", push_on_toast:"🔔 Notifications du live activées", push_off_toast:"Notifications du live désactivées" },
    es:{ nh_blocked:"⚠️ Las notificaciones están bloqueadas en este dispositivo, así que no llegarán los recordatorios. Permítelas en los ajustes del navegador o del teléfono (pasos abajo).", nh_app:"Consejo: instala el sitio como app para recibir las notificaciones con más fiabilidad.", nh_q:"¿Sin sonido o sin notificación?", nh_intro:"El sitio no puede ver los ajustes de sonido del teléfono. Revisa:", nh_and1:"Ajustes → Notificaciones → Ép Study Room (o Chrome): permítelas, elige Alerta (no Silencio) y activa el sonido.", nh_and2:"Desactiva No molestar / Modo descanso y comprueba que el teléfono no esté en silencio.", nh_and3:"Ajustes → Aplicaciones → Ép Study Room (o Chrome) → Batería → Sin restricciones.", nh_ios1:"Añade el sitio a la pantalla de inicio y ábrelo desde ese icono (iOS 16.4 o posterior).", nh_ios2:"Ajustes → Notificaciones → Ép Study Room: permítelas y activa los sonidos.", nh_ios3:"Desactiva Concentración / No molestar y el interruptor de silencio.", plr_on:"Recordatorios del planificador, incluso con el sitio cerrado", plr_note:"Actívalo para recibir un aviso unos 10 minutos antes de cada tarea del planificador.", plr_ok:"Activado: este dispositivo recibe los recordatorios incluso con el sitio cerrado (pueden llegar unos minutos tarde).", plr_fg:"Activado, pero este dispositivo solo avisa con el sitio abierto. Activa la notificación de arriba para recibirlos con el sitio cerrado.", plp_on:"Mostrar las tareas de hoy al salir del sitio", plp_note:"Actívalo para mantener tus tareas pendientes de hoy, en silencio (sin sonido), en las notificaciones y la pantalla de bloqueo del teléfono. En el ordenador, la lista aparece en una esquina al salir del sitio.", plp_ok:"Activado en este dispositivo. Las tareas de hoy quedan en silencio en las notificaciones y la pantalla de bloqueo, y se actualizan al añadir o marcar tareas.", plp_ok_pc:"Activado en este dispositivo. Sal del sitio o cambia a otra app para ver la lista de hoy.", plp_ios:"iPhone/iPad: primero añade este sitio a la pantalla de inicio y ábrelo desde allí.", plp_title:"Hoy · quedan {n} tareas", plp_more:"+{n} más", plp_on_toast:"Las tareas de hoy aparecerán al salir del sitio", plp_off_toast:"Las tareas de hoy ya no aparecerán fuera del sitio", lr_on:"Campana mientras el sitio está abierto", push_on:"Avisarme cuando empiece el directo, aunque el sitio esté cerrado", push_note:"Actívalo para recibir una notificación en este dispositivo cuando empiece un directo programado, aunque el sitio o la app estén cerrados. Puede llegar con unos minutos de retraso.",
      push_ok:"Activado: este dispositivo recibe una notificación cuando empieza un directo, aunque el sitio esté cerrado (puede tardar unos minutos).", push_busy:"Activando…",
      push_ios:"En iPhone y iPad, primero añade el sitio a la pantalla de inicio (iOS 16.4 o posterior), ábrelo desde allí y luego activa esto.",
      push_unsup:"Este navegador no puede recibir notificaciones con el sitio cerrado. Prueba con Chrome, Edge, Firefox o Safari.",
      push_denied:"Las notificaciones están bloqueadas para este sitio. Permítelas desde el icono junto a la barra de direcciones (o en los ajustes del teléfono) y vuelve a intentarlo.",
      push_err:"No se pudieron activar las notificaciones ahora. Revisa la conexión y vuelve a intentarlo.", push_on_toast:"🔔 Avisos del directo activados", push_off_toast:"Avisos del directo desactivados" }
  };
  Object.keys(P).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], P[l]); });
  /* Hành trình trăng 480 ngày: điểm danh đi theo con đường (chặng = đoạn giữa hai trạm), lịch 480 chấm */
  const MJ2 = {
    hi:{ club_full_sub:"आप रास्ते के एक नए पड़ाव पर पहुँच गए। उसकी तस्वीर खोलकर देखें।", club_how3:"हर दिन रास्ते पर एक कदम है। चाँद रोज़ थोड़ा भरता है और पूरा रास्ता तय करने पर पूरा हो जाता है।", mj_full_plus:"+1 पूर्णिमा जमा! कभी एक दिन छूट जाए तो इससे अपनी स्ट्रीक बचाएँ।", mj_how4:"रास्ता {t} दिन लंबा है और इसमें {s} पड़ाव हैं। जिन पड़ावों तक आप पहुँच चुके हैं वे स्ट्रीक टूटने पर भी खुले रहते हैं। लगातार हर {e} दिन पर एक पूर्णिमा जमा होती है: कोई दिन छूट जाए तो उससे स्ट्रीक बचाएँ।", mj_bank:"जमा पूर्णिमा। कोई दिन छूट जाए तो एक से स्ट्रीक बचाएँ।", mj_rescue:"आपसे {g} दिन छूट गए, इसलिए आपकी {n} दिन की स्ट्रीक टूट गई है। इसे बचाने के लिए {g} जमा पूर्णिमा इस्तेमाल करें।", mj_rescue_btn:"{g} पूर्णिमा से स्ट्रीक बचाएँ", mj_rescue_note:"बिना पूर्णिमा इस्तेमाल किए चेक-इन करने पर स्ट्रीक दिन 1 से फिर शुरू होगी।", mj_rescued:"{g} पूर्णिमा इस्तेमाल हुई। आपकी {n} दिन की स्ट्रीक सुरक्षित है!", mj_bank_t:"चाँद भंडार", mj_bank_note:"कोई दिन छूट गया? स्ट्रीक बचाने के लिए 1 चाँद इस्तेमाल करें।", mj_cur:"मौजूदा स्ट्रीक", mj_best_l:"सबसे लंबी स्ट्रीक", mj_nextmoon:"अगला चाँद", mj_nextmoon_v:"{n} दिन में", mj_nextmoon_today:"आज चेक-इन करें", mj_nextmoon_tmr:"कल", mj_used:"इस्तेमाल किए चाँद", mj_h1:"स्ट्रीम के साथ पढ़ें, फिर चेक-इन दबाएँ। दिन में एक बार काफ़ी है।", mj_h2:"हर दिन {t} दिन के रास्ते पर एक कदम है। हर पड़ाव एक तस्वीर खोलता है और खुला रहता है।", mj_h3:"लगातार हर {e} दिन पर 1 चाँद मिलता है। कोई दिन छूटे तो चाँद से स्ट्रीक बचाएँ।", mj_leg:"अगले पड़ाव तक {n} दिन और", mj_leg_one:"कल चेक-इन करें और अगले पड़ाव पर पहुँचें", mj_leg_today:"आज चेक-इन करें और अगले पड़ाव पर पहुँचें", mj_grid:"आपके {t} दिन", mj_grid_note:"हर बिंदु आपकी स्ट्रीक का एक दिन है। गोले रास्ते के पड़ाव हैं।", mj_after:"आपने पूरा रास्ता तय कर लिया। हर दिन अब भी गिना जाता है।", mj_450:"चाँदनी का टुकड़ा", mj_480:"मून के साथ घर" },
    ja:{ club_full_sub:"道の新しい場所に着きました。絵を開いて見てみましょう。", club_how3:"1日ごとに道を一歩進みます。月は毎日少しずつ満ちて、道を最後まで歩くと満月になります。", mj_full_plus:"満月を1つ貯めました！チェックインを忘れた日に使うと連続記録を守れます。", mj_how4:"道は{t}日、立ち寄る場所は{s}か所です。たどり着いた場所は連続記録が途切れても開いたままです。{e}日連続ごとに満月が1つ貯まり、チェックインを忘れた日に使うと連続記録を守れます。", mj_bank:"個の満月を貯めています。忘れた日に1つ使うと連続記録を守れます。", mj_rescue:"{g}日チェックインを忘れたため、{n}日の連続記録が途切れています。貯めた満月を{g}個使って守れます。", mj_rescue_btn:"満月を{g}個使って記録を守る", mj_rescue_note:"満月を使わずにチェックインすると、連続記録は1日目からやり直しになります。", mj_rescued:"満月を{g}個使いました。{n}日の連続記録は守られました！", mj_bank_t:"月のたくわえ", mj_bank_note:"忘れた日は月を1つ使って連続記録を守れます。", mj_cur:"現在の連続記録", mj_best_l:"最長記録", mj_nextmoon:"次の月まで", mj_nextmoon_v:"あと{n}日", mj_nextmoon_today:"今日チェックインでもらえます", mj_nextmoon_tmr:"明日", mj_used:"使った月", mj_h1:"配信と一緒に勉強して、チェックインを押しましょう。1日1回で十分です。", mj_h2:"1日ごとに{t}日の道を一歩進みます。たどり着いた場所の絵が開き、ずっと開いたままです。", mj_h3:"{e}日連続ごとに月が1つもらえます。忘れた日は月を使って連続記録を守れます。", mj_leg:"次の場所まであと{n}日", mj_leg_one:"明日チェックインすると次の場所に着きます", mj_leg_today:"今日チェックインすると次の場所に着きます", mj_grid:"あなたの{t}日", mj_grid_note:"点は連続記録の1日、輪は道の立ち寄る場所です。", mj_after:"道を最後まで歩きました。これからも毎日がカウントされます。", mj_450:"月明かりのかけら", mj_480:"ムーンとおうちへ" },
    ko:{ club_full_sub:"길의 새로운 장소에 도착했어요. 그림을 열어 보세요.", club_how3:"하루가 길 위의 한 걸음이에요. 달은 매일 조금씩 차올라 길을 끝까지 걸으면 보름달이 돼요.", mj_full_plus:"보름달 1개를 모았어요! 출석을 잊은 날 쓰면 연속 기록을 지킬 수 있어요.", mj_how4:"길은 {t}일, 머무는 곳은 {s}곳이에요. 도착한 곳은 연속 기록이 끊겨도 계속 열려 있어요. {e}일 연속마다 보름달이 하나 모이고, 출석을 잊은 날 쓰면 연속 기록을 지킬 수 있어요.", mj_bank:"개의 보름달을 모았어요. 출석을 잊은 날 1개를 쓰면 기록을 지켜요.", mj_rescue:"{g}일 출석을 놓쳐서 {n}일 연속 기록이 끊겼어요. 모아 둔 보름달 {g}개로 지킬 수 있어요.", mj_rescue_btn:"보름달 {g}개로 기록 지키기", mj_rescue_note:"보름달을 쓰지 않고 출석하면 연속 기록이 1일부터 다시 시작돼요.", mj_rescued:"보름달 {g}개를 썼어요. {n}일 연속 기록이 지켜졌어요!", mj_bank_t:"달 보관함", mj_bank_note:"하루 놓쳤나요? 달 1개로 연속 기록을 지켜요.", mj_cur:"현재 연속 기록", mj_best_l:"최장 연속 기록", mj_nextmoon:"다음 달까지", mj_nextmoon_v:"{n}일 남음", mj_nextmoon_today:"오늘 출석하면 받아요", mj_nextmoon_tmr:"내일", mj_used:"사용한 달", mj_h1:"스트림과 함께 공부하고 출석을 눌러요. 하루 한 번이면 충분해요.", mj_h2:"하루가 {t}일 길의 한 걸음이에요. 도착한 장소마다 그림이 열리고 계속 열려 있어요.", mj_h3:"{e}일 연속마다 달 1개를 받아요. 하루 놓치면 달로 연속 기록을 지켜요.", mj_leg:"다음 장소까지 {n}일 남았어요", mj_leg_one:"내일 출석하면 다음 장소에 도착해요", mj_leg_today:"오늘 출석하면 다음 장소에 도착해요", mj_grid:"나의 {t}일", mj_grid_note:"점 하나가 연속 기록의 하루, 동그라미는 길 위의 장소예요.", mj_after:"길을 끝까지 걸었어요. 앞으로의 하루하루도 계속 세어져요.", mj_450:"달빛 한 조각", mj_480:"문과 함께 집으로" },
    zh:{ club_full_sub:"你到达了路上的新一站，打开画看看吧。", club_how3:"每一天都是路上的一步。月亮每天圆一点，走完整条路时就是满月。", mj_full_plus:"存下了一轮满月！哪天忘了签到，可以用它保住连续记录。", mj_how4:"这条路共 {t} 天，有 {s} 个站。到过的站即使连续中断也会一直开放。每连续 {e} 天可以存下一轮满月：忘了签到时用它保住连续记录。", mj_bank:"轮存下的满月。忘了签到时用一轮保住连续记录。", mj_rescue:"你漏签了 {g} 天，{n} 天的连续记录中断了。可以用 {g} 轮存下的满月保住它。", mj_rescue_btn:"用 {g} 轮满月保住连续记录", mj_rescue_note:"不用满月直接签到的话，连续记录会从第 1 天重新开始。", mj_rescued:"用了 {g} 轮满月，{n} 天的连续记录保住了！", mj_bank_t:"月亮仓库", mj_bank_note:"漏签了？用 1 轮月亮保住连续记录。", mj_cur:"当前连续", mj_best_l:"最长连续", mj_nextmoon:"下一轮月亮", mj_nextmoon_v:"还有 {n} 天", mj_nextmoon_today:"今天签到就有", mj_nextmoon_tmr:"明天", mj_used:"已用月亮", mj_h1:"跟着直播学习，然后点签到。每天一次就够了。", mj_h2:"每一天都是 {t} 天之路上的一步。到达的每一站都会打开一幅画，并一直开放。", mj_h3:"每连续 {e} 天得到 1 轮月亮。漏签时用月亮保住连续记录。", mj_leg:"距离下一站还有 {n} 天", mj_leg_one:"明天签到就到下一站了", mj_leg_today:"今天签到就到下一站了", mj_grid:"你的 {t} 天", mj_grid_note:"每个点是连续签到的一天，圆圈是路上的站。", mj_after:"你走完了整条路，之后的每一天依然会被记录。", mj_450:"一片月光", mj_480:"和 Moon 回家" },
    fr:{ club_full_sub:"Vous êtes arrivé à une nouvelle étape du chemin. Ouvrez son image pour la découvrir.", club_how3:"Chaque jour est un pas sur le chemin. La lune se remplit un peu chaque jour et devient pleine à la fin du chemin.", mj_full_plus:"+1 pleine lune en réserve ! Si vous oubliez un jour, utilisez-la pour garder votre série.", mj_how4:"Le chemin fait {t} jours et compte {s} étapes. Les étapes atteintes restent ouvertes même si la série s’arrête. Chaque série de {e} jours vous donne une pleine lune en réserve : si vous oubliez un jour, utilisez-la pour sauver votre série.", mj_bank:"pleine(s) lune(s) en réserve. Utilisez-en une pour garder votre série si vous oubliez un jour.", mj_rescue:"Vous avez manqué {g} jour(s), votre série de {n} jours est interrompue. Vous pouvez utiliser {g} pleine(s) lune(s) pour la garder.", mj_rescue_btn:"Utiliser {g} pleine(s) lune(s) pour garder ma série", mj_rescue_note:"Si vous faites le check-in sans utiliser de lune, votre série repart du jour 1.", mj_rescued:"{g} pleine(s) lune(s) utilisée(s). Votre série de {n} jours est sauvée !", mj_bank_t:"Réserve de lunes", mj_bank_note:"Un jour manqué ? Utilisez 1 lune pour garder votre série.", mj_cur:"Série actuelle", mj_best_l:"Plus longue série", mj_nextmoon:"Prochaine lune", mj_nextmoon_v:"dans {n} jours", mj_nextmoon_today:"check-in aujourd’hui", mj_nextmoon_tmr:"demain", mj_used:"Lunes utilisées", mj_h1:"Étudiez avec le stream, puis faites le check-in. Une fois par jour suffit.", mj_h2:"Chaque jour est un pas sur le chemin de {t} jours. Chaque étape atteinte ouvre une image et reste ouverte.", mj_h3:"Chaque série de {e} jours vous donne une lune. Si vous manquez un jour, utilisez-la pour garder votre série.", mj_leg:"Encore {n} jours avant la prochaine étape", mj_leg_one:"Check-in demain pour atteindre la prochaine étape", mj_leg_today:"Check-in aujourd’hui pour atteindre la prochaine étape", mj_grid:"Vos {t} jours", mj_grid_note:"Chaque point est un jour de votre série. Les cercles sont les étapes du chemin.", mj_after:"Vous avez parcouru tout le chemin. Chaque jour compte toujours.", mj_450:"Un éclat de lune", mj_480:"À la maison avec Moon" },
    es:{ club_full_sub:"Llegaste a una nueva parada del camino. Abre su dibujo para verla.", club_how3:"Cada día es un paso en el camino. La luna se llena un poco cada día y queda llena al terminar todo el camino.", mj_full_plus:"¡+1 luna llena guardada! Si algún día olvidas registrarte, úsala para mantener tu racha.", mj_how4:"El camino dura {t} días y tiene {s} paradas. Las paradas a las que llegaste siguen abiertas aunque se rompa la racha. Cada {e} días seguidos guardas una luna llena: si olvidas un día, úsala para salvar tu racha.", mj_bank:"lunas llenas guardadas. Usa una para mantener tu racha si olvidas un día.", mj_rescue:"Te faltaron {g} día(s), así que tu racha de {n} días se rompió. Puedes usar {g} luna(s) llena(s) guardada(s) para mantenerla.", mj_rescue_btn:"Usar {g} luna(s) llena(s) para mantener mi racha", mj_rescue_note:"Si te registras sin usar una luna, tu racha vuelve a empezar desde el día 1.", mj_rescued:"Usaste {g} luna(s) llena(s). ¡Tu racha de {n} días está a salvo!", mj_bank_t:"Reserva de lunas", mj_bank_note:"¿Te faltó un día? Usa 1 luna para mantener tu racha.", mj_cur:"Racha actual", mj_best_l:"Racha más larga", mj_nextmoon:"Próxima luna", mj_nextmoon_v:"en {n} días", mj_nextmoon_today:"regístrate hoy", mj_nextmoon_tmr:"mañana", mj_used:"Lunas usadas", mj_h1:"Estudia con el stream y pulsa registrarse. Una vez al día basta.", mj_h2:"Cada día es un paso en el camino de {t} días. Cada parada a la que llegas abre un dibujo y queda abierta.", mj_h3:"Cada {e} días seguidos ganas una luna. Si te falta un día, úsala para mantener tu racha.", mj_leg:"Faltan {n} días para la siguiente parada", mj_leg_one:"Regístrate mañana para llegar a la siguiente parada", mj_leg_today:"Regístrate hoy para llegar a la siguiente parada", mj_grid:"Tus {t} días", mj_grid_note:"Cada punto es un día de tu racha. Los círculos son las paradas del camino.", mj_after:"Recorriste todo el camino. Cada día sigue contando.", mj_450:"Un trozo de luz de luna", mj_480:"En casa con Moon" }
  };
  Object.keys(MJ2).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], MJ2[l]); });
  /* Người đồng hành lâu năm: thời gian đồng hành cạnh tên (mốc 3 / 6 / 12 tháng) */
  const CT = {
    en:{ ct_m:"{n} months", ct_y1:"1 year", ct_y:"{n} years", ct_for:"Companion for {d}. Thank you for staying with us!" },
    vi:{ ct_m:"{n} tháng", ct_y1:"1 năm", ct_y:"{n} năm", ct_for:"Đã đồng hành {d}. Cảm ơn bạn đã ở lại cùng mình!" },
    hi:{ ct_m:"{n} महीने", ct_y1:"1 साल", ct_y:"{n} साल", ct_for:"{d} से साथी। साथ बने रहने के लिए धन्यवाद!" },
    ja:{ ct_m:"{n}か月", ct_y1:"1年", ct_y:"{n}年", ct_for:"仲間になって{d}。いつも一緒にいてくれてありがとう！" },
    ko:{ ct_m:"{n}개월", ct_y1:"1년", ct_y:"{n}년", ct_for:"{d}째 함께하는 동반자. 늘 함께해 줘서 고마워요!" },
    zh:{ ct_m:"{n} 个月", ct_y1:"1 年", ct_y:"{n} 年", ct_for:"已陪伴 {d}。谢谢你一直都在！" },
    fr:{ ct_m:"{n} mois", ct_y1:"1 an", ct_y:"{n} ans", ct_for:"Compagnon depuis {d}. Merci d'être toujours là !" },
    es:{ ct_m:"{n} meses", ct_y1:"1 año", ct_y:"{n} años", ct_for:"Acompañante desde hace {d}. ¡Gracias por seguir con nosotros!" }
  };
  Object.keys(CT).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], CT[l]); });
})();

/* ---------- nhắc giữ chuỗi Hành trình trăng (bảng chuông 🔔 và trang Hành trình trăng, pages.js mjRemTick).
   mjr_keep / mjr_moon / mjr_rescue cũng có trong scripts/push-moon.mjs (thông báo khi đã đóng web): sửa ở đây thì sửa cả bên đó ---------- */
(function () {
  const MJR = {
    en:{ mjr_on:"Remind me at {h} to keep my Moon Journey streak", mjr_note:"Turn on to get one gentle reminder at {h} on days you haven't checked in yet.",
      mjr_ok:"On: this device reminds you at {h} if you haven't checked in, even with the site closed (it can be a few minutes late).",
      mjr_fg:"On, but this device can only remind you while the site is open. Allow notifications to be reminded with the site closed.",
      mjr_keep:"You haven't checked in today. Check in before midnight to keep your {n}-day streak.", mjr_moon:"If you miss today, you can still keep it with a saved full moon (you have 🌕 × {b}).",
      mjr_rescue:"Your {n}-day streak broke, but you can keep it with 🌕 × {g}. Open Moon Journey to use them, then check in.", mjr_on_toast:"🌙 Streak reminder on", mjr_off_toast:"Streak reminder off" },
    vi:{ mjr_on:"Nhắc mình lúc {h} để giữ chuỗi Hành trình trăng", mjr_note:"Bật để được nhắc nhẹ một lần lúc {h} vào những ngày bạn chưa điểm danh.",
      mjr_ok:"Đã bật: máy này nhắc bạn lúc {h} nếu chưa điểm danh, kể cả khi đã đóng web (có thể trễ vài phút).",
      mjr_fg:"Đã bật, nhưng máy này chỉ nhắc được khi web đang mở. Cho phép thông báo để được nhắc cả khi đã đóng web.",
      mjr_keep:"Hôm nay bạn chưa điểm danh. Điểm danh trước nửa đêm để giữ chuỗi {n} ngày nhé.", mjr_moon:"Lỡ quên thì vẫn giữ được chuỗi bằng một trăng tròn tích trữ (bạn đang có 🌕 × {b}).",
      mjr_rescue:"Chuỗi {n} ngày vừa đứt, nhưng bạn giữ lại được bằng 🌕 × {g}. Mở Hành trình trăng để dùng trăng rồi điểm danh nhé.", mjr_on_toast:"🌙 Đã bật nhắc giữ chuỗi", mjr_off_toast:"Đã tắt nhắc giữ chuỗi" },
    hi:{ mjr_on:"{h} बजे याद दिलाएँ ताकि चंद्रमा यात्रा की स्ट्रीक बनी रहे", mjr_note:"जिस दिन आपने अभी तक चेक इन नहीं किया, उस दिन {h} बजे एक हल्का रिमाइंडर पाने के लिए चालू करें।",
      mjr_ok:"चालू: अगर आपने चेक इन नहीं किया है तो यह डिवाइस {h} बजे याद दिलाएगा, साइट बंद होने पर भी (कुछ मिनट देर हो सकती है)।",
      mjr_fg:"चालू है, पर यह डिवाइस सिर्फ़ साइट खुली होने पर याद दिला सकता है। साइट बंद होने पर भी याद दिलाने के लिए सूचनाएँ चालू करें।",
      mjr_keep:"आपने आज अभी तक चेक इन नहीं किया। अपनी {n} दिन की स्ट्रीक बनाए रखने के लिए आधी रात से पहले चेक इन करें।", mjr_moon:"आज छूट भी जाए तो एक जमा पूर्णिमा से इसे बचा सकते हैं (आपके पास 🌕 × {b} हैं)।",
      mjr_rescue:"आपकी {n} दिन की स्ट्रीक टूट गई, पर 🌕 × {g} से इसे बचा सकते हैं। चंद्रमा यात्रा खोलकर पूर्णिमा इस्तेमाल करें, फिर चेक इन करें।", mjr_on_toast:"🌙 स्ट्रीक रिमाइंडर चालू", mjr_off_toast:"स्ट्रीक रिमाइंडर बंद" },
    ja:{ mjr_on:"{h}に月の旅の連続記録をお知らせ", mjr_note:"オンにすると、まだチェックインしていない日の{h}に一度だけやさしくお知らせします。",
      mjr_ok:"オン：チェックインしていなければ、サイトを閉じていても{h}にこの端末へお知らせします（数分遅れることがあります）。",
      mjr_fg:"オンですが、この端末ではサイトを開いている間だけお知らせできます。閉じていても受け取るには通知を許可してください。",
      mjr_keep:"今日はまだチェックインしていません。{n}日の連続記録を守るため、0時までにチェックインしましょう。", mjr_moon:"もし忘れても、貯めた満月で守れます（いま 🌕 × {b}）。",
      mjr_rescue:"{n}日の連続記録が途切れましたが、🌕 × {g} で守れます。月の旅を開いて満月を使ってから、チェックインしましょう。", mjr_on_toast:"🌙 連続記録のお知らせをオンにしました", mjr_off_toast:"連続記録のお知らせをオフにしました" },
    ko:{ mjr_on:"{h}에 달 여행 연속 기록 알림 받기", mjr_note:"켜 두면 아직 체크인하지 않은 날 {h}에 한 번 살짝 알려 드려요.",
      mjr_ok:"켜짐: 체크인하지 않았다면 사이트를 닫아도 {h}에 이 기기로 알려 드려요(몇 분 늦을 수 있어요).",
      mjr_fg:"켜져 있지만 이 기기는 사이트가 열려 있을 때만 알릴 수 있어요. 닫아도 받으려면 알림을 허용하세요.",
      mjr_keep:"오늘 아직 체크인하지 않았어요. 자정 전에 체크인하고 {n}일 연속 기록을 지켜요.", mjr_moon:"혹시 놓쳐도 모아 둔 보름달로 지킬 수 있어요(지금 🌕 × {b}).",
      mjr_rescue:"{n}일 연속 기록이 끊겼지만 🌕 × {g}로 지킬 수 있어요. 달 여행을 열어 보름달을 쓴 뒤 체크인하세요.", mjr_on_toast:"🌙 연속 기록 알림 켜짐", mjr_off_toast:"연속 기록 알림 꺼짐" },
    zh:{ mjr_on:"{h} 提醒我保持月亮之旅的连续记录", mjr_note:"开启后，在你还没签到的日子，{h} 会轻轻提醒你一次。",
      mjr_ok:"已开启：如果还没签到，这台设备会在 {h} 提醒你，即使关闭网站也可以（可能晚几分钟）。",
      mjr_fg:"已开启，但这台设备只能在网站打开时提醒。允许通知后，关闭网站也能收到。",
      mjr_keep:"你今天还没签到。午夜前签到，就能保住 {n} 天的连续记录。", mjr_moon:"就算错过了，也可以用存下的满月保住它（你现在有 🌕 × {b}）。",
      mjr_rescue:"你 {n} 天的连续记录中断了，但可以用 🌕 × {g} 保住它。打开月亮之旅使用满月，然后再签到。", mjr_on_toast:"🌙 已开启连续记录提醒", mjr_off_toast:"已关闭连续记录提醒" },
    fr:{ mjr_on:"Me rappeler à {h} de garder ma série du Voyage lunaire", mjr_note:"Activez pour recevoir un petit rappel à {h} les jours où vous n'avez pas encore pointé.",
      mjr_ok:"Activé : si vous n'avez pas pointé, cet appareil vous le rappelle à {h}, même site fermé (parfois avec quelques minutes de retard).",
      mjr_fg:"Activé, mais cet appareil ne peut rappeler que lorsque le site est ouvert. Autorisez les notifications pour être prévenu site fermé.",
      mjr_keep:"Vous n'avez pas encore pointé aujourd'hui. Pointez avant minuit pour garder votre série de {n} jours.", mjr_moon:"Si vous oubliez, vous pourrez encore la garder avec une pleine lune en réserve (vous avez 🌕 × {b}).",
      mjr_rescue:"Votre série de {n} jours est interrompue, mais vous pouvez la garder avec 🌕 × {g}. Ouvrez le Voyage lunaire pour les utiliser, puis pointez.", mjr_on_toast:"🌙 Rappel de série activé", mjr_off_toast:"Rappel de série désactivé" },
    es:{ mjr_on:"Recordarme a las {h} mantener mi racha del Viaje a la luna", mjr_note:"Actívalo para recibir un aviso suave a las {h} los días que aún no te hayas registrado.",
      mjr_ok:"Activado: si no te has registrado, este dispositivo te avisa a las {h}, incluso con el sitio cerrado (puede llegar unos minutos tarde).",
      mjr_fg:"Activado, pero este dispositivo solo puede avisarte con el sitio abierto. Permite las notificaciones para recibirlo con el sitio cerrado.",
      mjr_keep:"Hoy aún no te has registrado. Regístrate antes de medianoche para mantener tu racha de {n} días.", mjr_moon:"Si se te pasa, aún puedes mantenerla con una luna llena guardada (tienes 🌕 × {b}).",
      mjr_rescue:"Tu racha de {n} días se rompió, pero puedes mantenerla con 🌕 × {g}. Abre el Viaje a la luna para usarlas y luego regístrate.", mjr_on_toast:"🌙 Aviso de racha activado", mjr_off_toast:"Aviso de racha desactivado" }
  };
  Object.keys(MJR).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], MJR[l]); });
})();

/* Lịch live theo giờ bắt đầu thật: tới giờ lịch mà chưa lên sóng thì báo "Sắp bắt đầu"; đã bắt đầu trễ/sớm thì ghi giờ dự kiến */
(function () {
  const G = {
    en:{ live_waiting:"Starting soon", live_waiting_b:"Planned {t}", live_moved:"planned {t}" },
    vi:{ live_waiting:"Sắp bắt đầu", live_waiting_b:"Dự kiến {t}", live_moved:"dự kiến {t}" },
    hi:{ live_waiting:"जल्द शुरू होगा", live_waiting_b:"योजना {t}", live_moved:"योजना {t}" },
    ja:{ live_waiting:"まもなく開始", live_waiting_b:"予定 {t}", live_moved:"予定 {t}" },
    ko:{ live_waiting:"곧 시작해요", live_waiting_b:"예정 {t}", live_moved:"예정 {t}" },
    zh:{ live_waiting:"即将开始", live_waiting_b:"预计 {t}", live_moved:"预计 {t}" },
    fr:{ live_waiting:"Bientôt en direct", live_waiting_b:"Prévu {t}", live_moved:"prévu {t}" },
    es:{ live_waiting:"Empieza pronto", live_waiting_b:"Previsto {t}", live_moved:"previsto {t}" }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* ---------- âm thông báo riêng cho từng loại (bảng chuông 🔔) ---------- */
(function () {
  const SNDT = {
 "en": {
  "snd_title": "Notification sounds",
  "snd_master": "Sounds on",
  "snd_play": "Play",
  "snd_note": "These sounds play only while the site is open. A notification that appears after you close the site uses your device's own sound, which the site cannot change. If your device is on silent, no sound plays.",
  "snd_c_live_soon": "Live in a few minutes",
  "snd_c_live_now": "Live is starting",
  "snd_c_planner": "Planner task",
  "snd_c_goal": "Weekly goal reached",
  "snd_c_moon": "Moon Journey streak",
  "snd_c_focus": "Focus session ended",
  "snd_c_break": "Break ended",
  "snd_c_admin": "New request (admin)",
  "snd_t_bell": "Bell",
  "snd_t_soft": "Soft chime",
  "snd_t_alarm": "Alarm",
  "snd_t_drop": "Water drop",
  "snd_t_harp": "Harp",
  "snd_t_marimba": "Marimba",
  "snd_t_pop": "Pop",
  "snd_t_fanfare": "Fanfare",
  "snd_t_gong": "Gong",
  "snd_t_twinkle": "Sparkle"
 },
 "vi": {
  "snd_title": "Âm thanh thông báo",
  "snd_master": "Bật tiếng chuông",
  "snd_play": "Nghe thử",
  "snd_note": "Các tiếng này chỉ kêu khi web đang mở. Thông báo hiện ra sau khi bạn đã đóng web sẽ kêu bằng âm thanh của chính điện thoại hoặc máy tính, web không đổi được. Nếu máy đang để im lặng thì sẽ không có tiếng.",
  "snd_c_live_soon": "Sắp tới giờ live",
  "snd_c_live_now": "Live bắt đầu",
  "snd_c_planner": "Việc trong Planner",
  "snd_c_goal": "Đạt mục tiêu tuần",
  "snd_c_moon": "Chuỗi Hành trình trăng",
  "snd_c_focus": "Hết phiên tập trung",
  "snd_c_break": "Hết giờ nghỉ",
  "snd_c_admin": "Yêu cầu mới (admin)",
  "snd_t_bell": "Chuông ngân",
  "snd_t_soft": "Chuông nhẹ",
  "snd_t_alarm": "Báo thức",
  "snd_t_drop": "Giọt nước",
  "snd_t_harp": "Đàn hạc",
  "snd_t_marimba": "Mộc cầm",
  "snd_t_pop": "Tách nhẹ",
  "snd_t_fanfare": "Kèn mừng",
  "snd_t_gong": "Cồng",
  "snd_t_twinkle": "Lấp lánh"
 },
 "hi": {
  "snd_title": "सूचना की आवाज़ें",
  "snd_master": "आवाज़ चालू",
  "snd_play": "सुनें",
  "snd_note": "ये आवाज़ें तभी बजती हैं जब साइट खुली हो। साइट बंद करने के बाद आने वाली सूचना आपके डिवाइस की अपनी आवाज़ में बजती है, जिसे साइट बदल नहीं सकती। डिवाइस साइलेंट हो तो आवाज़ नहीं आएगी।",
  "snd_c_live_soon": "लाइव कुछ मिनट में",
  "snd_c_live_now": "लाइव शुरू हो रहा है",
  "snd_c_planner": "प्लानर का काम",
  "snd_c_goal": "साप्ताहिक लक्ष्य पूरा",
  "snd_c_moon": "मून जर्नी स्ट्रीक",
  "snd_c_focus": "फ़ोकस सत्र खत्म",
  "snd_c_break": "ब्रेक खत्म",
  "snd_c_admin": "नया अनुरोध (एडमिन)",
  "snd_t_bell": "घंटी",
  "snd_t_soft": "हल्की घंटी",
  "snd_t_alarm": "अलार्म",
  "snd_t_drop": "पानी की बूँद",
  "snd_t_harp": "हार्प",
  "snd_t_marimba": "मरिम्बा",
  "snd_t_pop": "पॉप",
  "snd_t_fanfare": "फ़ैनफ़ेयर",
  "snd_t_gong": "गोंग",
  "snd_t_twinkle": "झिलमिल"
 },
 "ja": {
  "snd_title": "通知音",
  "snd_master": "音を鳴らす",
  "snd_play": "試聴",
  "snd_note": "この音はサイトを開いている間だけ鳴ります。サイトを閉じた後に表示される通知は端末自身の音で鳴り、サイト側では変えられません。端末がサイレントのときは鳴りません。",
  "snd_c_live_soon": "まもなくライブ",
  "snd_c_live_now": "ライブ開始",
  "snd_c_planner": "プランナーのタスク",
  "snd_c_goal": "週間目標達成",
  "snd_c_moon": "ムーンジャーニーの連続記録",
  "snd_c_focus": "集中セッション終了",
  "snd_c_break": "休憩終了",
  "snd_c_admin": "新しいリクエスト（管理者）",
  "snd_t_bell": "ベル",
  "snd_t_soft": "やさしいチャイム",
  "snd_t_alarm": "アラーム",
  "snd_t_drop": "水滴",
  "snd_t_harp": "ハープ",
  "snd_t_marimba": "マリンバ",
  "snd_t_pop": "ポップ",
  "snd_t_fanfare": "ファンファーレ",
  "snd_t_gong": "ゴング",
  "snd_t_twinkle": "きらめき"
 },
 "ko": {
  "snd_title": "알림음",
  "snd_master": "소리 켜기",
  "snd_play": "미리 듣기",
  "snd_note": "이 소리는 사이트가 열려 있는 동안에만 납니다. 사이트를 닫은 뒤 표시되는 알림은 기기 자체의 소리를 쓰며, 사이트에서 바꿀 수 없습니다. 기기가 무음이면 소리가 나지 않습니다.",
  "snd_c_live_soon": "곧 라이브",
  "snd_c_live_now": "라이브 시작",
  "snd_c_planner": "플래너 할 일",
  "snd_c_goal": "주간 목표 달성",
  "snd_c_moon": "문 저니 연속 기록",
  "snd_c_focus": "집중 세션 종료",
  "snd_c_break": "휴식 종료",
  "snd_c_admin": "새 요청(관리자)",
  "snd_t_bell": "벨",
  "snd_t_soft": "부드러운 차임",
  "snd_t_alarm": "알람",
  "snd_t_drop": "물방울",
  "snd_t_harp": "하프",
  "snd_t_marimba": "마림바",
  "snd_t_pop": "팝",
  "snd_t_fanfare": "팡파르",
  "snd_t_gong": "공",
  "snd_t_twinkle": "반짝임"
 },
 "zh": {
  "snd_title": "通知铃声",
  "snd_master": "开启声音",
  "snd_play": "试听",
  "snd_note": "这些声音只在网站打开时播放。关闭网站后弹出的通知会使用设备自带的提示音，网站无法更改。设备静音时不会有声音。",
  "snd_c_live_soon": "直播即将开始",
  "snd_c_live_now": "直播开始",
  "snd_c_planner": "计划任务",
  "snd_c_goal": "达成每周目标",
  "snd_c_moon": "月亮之旅连续打卡",
  "snd_c_focus": "专注时段结束",
  "snd_c_break": "休息结束",
  "snd_c_admin": "新请求（管理员）",
  "snd_t_bell": "铃声",
  "snd_t_soft": "轻柔钟声",
  "snd_t_alarm": "闹钟",
  "snd_t_drop": "水滴",
  "snd_t_harp": "竖琴",
  "snd_t_marimba": "马林巴",
  "snd_t_pop": "啵",
  "snd_t_fanfare": "号角",
  "snd_t_gong": "铜锣",
  "snd_t_twinkle": "闪烁"
 },
 "fr": {
  "snd_title": "Sons de notification",
  "snd_master": "Activer les sons",
  "snd_play": "Écouter",
  "snd_note": "Ces sons ne retentissent que lorsque le site est ouvert. Une notification affichée après la fermeture du site utilise le son de votre appareil, que le site ne peut pas changer. Si l'appareil est en mode silencieux, aucun son n'est joué.",
  "snd_c_live_soon": "Live dans quelques minutes",
  "snd_c_live_now": "Le live commence",
  "snd_c_planner": "Tâche du Planner",
  "snd_c_goal": "Objectif de la semaine atteint",
  "snd_c_moon": "Série Voyage de la Lune",
  "snd_c_focus": "Fin de la session de focus",
  "snd_c_break": "Fin de la pause",
  "snd_c_admin": "Nouvelle demande (admin)",
  "snd_t_bell": "Cloche",
  "snd_t_soft": "Carillon doux",
  "snd_t_alarm": "Alarme",
  "snd_t_drop": "Goutte d'eau",
  "snd_t_harp": "Harpe",
  "snd_t_marimba": "Marimba",
  "snd_t_pop": "Pop",
  "snd_t_fanfare": "Fanfare",
  "snd_t_gong": "Gong",
  "snd_t_twinkle": "Scintillement"
 },
 "es": {
  "snd_title": "Sonidos de notificación",
  "snd_master": "Activar sonidos",
  "snd_play": "Escuchar",
  "snd_note": "Estos sonidos solo suenan mientras el sitio está abierto. Una notificación que aparece tras cerrar el sitio usa el sonido del propio dispositivo, que el sitio no puede cambiar. Si el dispositivo está en silencio, no suena nada.",
  "snd_c_live_soon": "Directo en unos minutos",
  "snd_c_live_now": "El directo empieza",
  "snd_c_planner": "Tarea del Planner",
  "snd_c_goal": "Meta semanal lograda",
  "snd_c_moon": "Racha del Viaje de la Luna",
  "snd_c_focus": "Fin de la sesión de enfoque",
  "snd_c_break": "Fin del descanso",
  "snd_c_admin": "Nueva solicitud (admin)",
  "snd_t_bell": "Campana",
  "snd_t_soft": "Campanilla suave",
  "snd_t_alarm": "Alarma",
  "snd_t_drop": "Gota de agua",
  "snd_t_harp": "Arpa",
  "snd_t_marimba": "Marimba",
  "snd_t_pop": "Pop",
  "snd_t_fanfare": "Fanfarria",
  "snd_t_gong": "Gong",
  "snd_t_twinkle": "Destello"
 }
};
  Object.keys(SNDT).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], SNDT[l]); });
})();

/* nút mở rộng phần chỉnh nhắc live trong bảng chuông */
(function () {
  const M = {"en": "Fine-tune live reminders", "vi": "Chỉnh nhắc giờ live", "hi": "लाइव रिमाइंडर बदलें", "ja": "ライブのお知らせを調整", "ko": "라이브 알림 세부 설정", "zh": "调整直播提醒", "fr": "Régler les rappels de live", "es": "Ajustar recordatorios del directo"};
  Object.keys(M).forEach(l => { I18N[l] = I18N[l] || {}; I18N[l].lr_more = M[l]; });
})();

/* mục "Lưu ý khi dùng chuông" trong bảng chuông */
(function () {
  const TIPS = {
 "en": {
  "snd_tips_t": "Tips for using the chimes",
  "snd_tip1": "Chimes only play while the site or app is open. Tap the page once after opening it so the browser allows sound.",
  "snd_tip2": "If your phone is on silent or the volume is low, you will not hear them.",
  "snd_tip3": "A reminder that arrives after you close the site uses your device's own notification sound, which the site cannot change.",
  "snd_tip4": "Planner reminders only work for tasks that have a start time."
 },
 "vi": {
  "snd_tips_t": "Lưu ý khi dùng chuông",
  "snd_tip1": "Chuông chỉ kêu khi web hoặc app đang mở. Sau khi mở, hãy chạm vào trang một lần để trình duyệt cho phép phát tiếng.",
  "snd_tip2": "Điện thoại đang để im lặng hoặc nhỏ tiếng thì sẽ không nghe được.",
  "snd_tip3": "Thông báo đến sau khi đã đóng web dùng âm thanh của chính máy bạn, web không đổi được.",
  "snd_tip4": "Nhắc việc Planner chỉ có với việc đã đặt giờ bắt đầu."
 },
 "hi": {
  "snd_tips_t": "चाइम इस्तेमाल करने की सलाह",
  "snd_tip1": "चाइम तभी बजती है जब साइट या ऐप खुला हो। खोलने के बाद पेज पर एक बार टैप करें ताकि ब्राउज़र आवाज़ की अनुमति दे।",
  "snd_tip2": "फ़ोन साइलेंट या आवाज़ कम हो तो आपको सुनाई नहीं देगा।",
  "snd_tip3": "साइट बंद करने के बाद आने वाली सूचना आपके डिवाइस की अपनी आवाज़ में बजती है, जिसे साइट बदल नहीं सकती।",
  "snd_tip4": "प्लानर रिमाइंडर सिर्फ़ उन कामों के लिए हैं जिनका शुरू होने का समय तय है।"
 },
 "ja": {
  "snd_tips_t": "チャイムを使うときのご注意",
  "snd_tip1": "チャイムはサイトやアプリを開いている間だけ鳴ります。開いたあとにページを一度タップして、ブラウザに音を許可させてください。",
  "snd_tip2": "端末がサイレントや音量が小さい場合は聞こえません。",
  "snd_tip3": "サイトを閉じた後に届く通知は端末自身の通知音で鳴り、サイト側では変えられません。",
  "snd_tip4": "プランナーのお知らせは、開始時刻を設定したタスクだけが対象です。"
 },
 "ko": {
  "snd_tips_t": "알림음 사용 안내",
  "snd_tip1": "알림음은 사이트나 앱이 열려 있을 때만 납니다. 연 뒤 페이지를 한 번 탭해 브라우저가 소리를 허용하게 해 주세요.",
  "snd_tip2": "기기가 무음이거나 볼륨이 낮으면 들리지 않습니다.",
  "snd_tip3": "사이트를 닫은 뒤 오는 알림은 기기 자체의 알림음을 사용하며, 사이트에서 바꿀 수 없습니다.",
  "snd_tip4": "플래너 알림은 시작 시간이 있는 할 일에만 울립니다."
 },
 "zh": {
  "snd_tips_t": "使用铃声的提示",
  "snd_tip1": "铃声只在网站或应用打开时播放。打开后请点一下页面，浏览器才会允许发声。",
  "snd_tip2": "手机静音或音量太低时听不到。",
  "snd_tip3": "关闭网站后收到的提醒使用设备自带的提示音，网站无法更改。",
  "snd_tip4": "计划提醒只对设置了开始时间的任务有效。"
 },
 "fr": {
  "snd_tips_t": "À savoir sur les carillons",
  "snd_tip1": "Les carillons ne sonnent que lorsque le site ou l'appli est ouvert. Après l'ouverture, touchez la page une fois pour que le navigateur autorise le son.",
  "snd_tip2": "Si le téléphone est en silencieux ou le volume bas, vous ne les entendrez pas.",
  "snd_tip3": "Un rappel reçu après la fermeture du site utilise le son de notification de votre appareil, que le site ne peut pas changer.",
  "snd_tip4": "Les rappels du Planner ne concernent que les tâches ayant une heure de début."
 },
 "es": {
  "snd_tips_t": "Consejos sobre los avisos sonoros",
  "snd_tip1": "Los sonidos solo suenan con el sitio o la app abiertos. Tras abrirlos, toca la página una vez para que el navegador permita el sonido.",
  "snd_tip2": "Si el móvil está en silencio o con el volumen bajo, no los oirás.",
  "snd_tip3": "Un aviso que llega con el sitio cerrado usa el sonido de notificación del propio dispositivo, que el sitio no puede cambiar.",
  "snd_tip4": "Los recordatorios del Planner solo funcionan con tareas que tengan hora de inicio."
 }
};
  Object.keys(TIPS).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], TIPS[l]); });
})();

/* dòng nhắc bấm vào chuông khi mới vào web */
(function () {
  const H = {"en": {"bell_hint": "Tap the bell 🔔 to get live reminders with a chime.", "snd_close": "Close"}, "vi": {"bell_hint": "Bấm vào chuông 🔔 để nhận nhắc giờ live kèm tiếng chuông.", "snd_close": "Đóng"}, "hi": {"bell_hint": "लाइव रिमाइंडर और घंटी की आवाज़ के लिए घंटी 🔔 दबाएँ।", "snd_close": "बंद करें"}, "ja": {"bell_hint": "ベル 🔔 をタップすると、チャイム付きでライブのお知らせが届きます。", "snd_close": "閉じる"}, "ko": {"bell_hint": "종 🔔 을 눌러 알림음과 함께 라이브 알림을 받아 보세요.", "snd_close": "닫기"}, "zh": {"bell_hint": "点一下铃铛 🔔，即可收到带铃声的直播提醒。", "snd_close": "关闭"}, "fr": {"bell_hint": "Touchez la cloche 🔔 pour être prévenu des lives avec un carillon.", "snd_close": "Fermer"}, "es": {"bell_hint": "Toca la campana 🔔 para recibir avisos del directo con sonido.", "snd_close": "Cerrar"}};
  Object.keys(H).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], H[l]); });
})();

/* Mục "Hướng dẫn" trên menu (chạy hướng dẫn từng bước). Nội dung các bước nằm ở guide.js (đủ 8 tiếng) */
(function () {
  const G = {
    en:{ nav_guide:"Guide" },
    vi:{ nav_guide:"Hướng dẫn" },
    hi:{ nav_guide:"गाइड" },
    ja:{ nav_guide:"ガイド" },
    ko:{ nav_guide:"안내" },
    zh:{ nav_guide:"使用指南" },
    fr:{ nav_guide:"Guide" },
    es:{ nav_guide:"Guía" }
  };
  Object.keys(G).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], G[l]); });
})();

/* Bản dịch bổ sung cho 6 ngôn ngữ (mã dùng thử, mục tiêu ủng hộ, hiệu ứng nền, nút tuần trước/sau của Planner…); en/vi nằm cạnh chỗ dùng ở pages.js, planner.js */
(function () {
  const B = {"en": {"pl_prev_week": "Previous week", "pl_next_week": "Next week"}, "vi": {"pl_prev_week": "Tuần trước", "pl_next_week": "Tuần sau"}, "ja": {"pl_prev_week": "前の週", "pl_next_week": "次の週", "comp_perk5": "ライブ勉強グループ：今だれが勉強中かをライブタイマーで見て、週間の集中ランキングに挑戦できます", "comp_perk6": "集中ルームで集中時間が無制限、1日の上限なし", "grp_title": "勉強グループ", "bg_fx": "背景エフェクト", "fx_galaxy": "銀河", "fx_clouds": "雲", "fx_petals": "花びら", "fx_fireflies": "蛍", "fx_off": "オフ", "trial_title": "試用コードをお持ちですか？", "trial_sub": "コードを入力すると、仲間の特典（週間プランナー、集中時間の無制限）を期間限定で無料でお試しできます。アカウントごとに1回までです。", "trial_ph": "例：TRY-ABCD-1234", "trial_btn": "有効にする", "trial_login": "試用コードを使うにはログインしてください。", "trial_bad": "このコードは無効か、期限切れか、使用回数の上限に達しています。", "trial_used": "このアカウントはすでに試用済みです。", "trial_ok": "試用を開始しました！{d}までお使いいただけます。", "trial_active": "試用は{d}まで有効です。", "trial_over": "試用期間が終了しました。引き続き特典を使うには仲間になってください。", "goal_title": "サイトと勉強グループを続けるために", "goal_note": "仲間のみなさん一人ひとりが、サイトと勉強グループを続けるための費用を支えてくれています。", "goal_done": "目標達成！この場所を続けてくれてありがとう。", "goal_of": "仲間 {n} / {m} 人", "perday": "1日あたり約{x}です。", "tr_left": "無料試用はあと{d}日で終了します。プランナー、勉強グループ、週間順位を続けるには仲間になってください。", "tr_left1": "無料試用は今日か明日で終了します。プランナー、勉強グループ、週間順位を続けるには仲間になってください。", "tr_cta": "仲間プランを見る", "mjs_write": "この場所について書く"}, "ko": {"pl_prev_week": "이전 주", "pl_next_week": "다음 주", "comp_perk5": "라이브 스터디 그룹: 지금 누가 공부 중인지 실시간 타이머로 보고, 주간 집중 순위에 도전해 보세요", "comp_perk6": "집중 룸에서 하루 제한 없이 무제한으로 집중", "grp_title": "스터디 그룹", "bg_fx": "배경 효과", "fx_galaxy": "은하", "fx_clouds": "구름", "fx_petals": "꽃잎", "fx_fireflies": "반딧불이", "fx_off": "끄기", "trial_title": "체험 코드가 있나요?", "trial_sub": "코드를 입력하면 동반자 혜택(주간 플래너, 무제한 집중)을 한시적으로 무료 체험할 수 있어요. 계정당 한 번만 사용할 수 있어요.", "trial_ph": "예: TRY-ABCD-1234", "trial_btn": "활성화", "trial_login": "체험 코드를 사용하려면 로그인하세요.", "trial_bad": "이 코드는 유효하지 않거나, 만료되었거나, 사용 횟수가 소진되었어요.", "trial_used": "이 계정은 이미 체험을 사용했어요.", "trial_ok": "체험이 시작됐어요! {d}까지 이용할 수 있어요.", "trial_active": "체험이 {d}까지 이어져요.", "trial_over": "체험 기간이 끝났어요. 혜택을 계속 이용하려면 동반자가 되어 주세요.", "goal_title": "사이트와 스터디 그룹을 이어 가기 위해", "goal_note": "동반자 한 분 한 분이 사이트와 스터디 그룹을 운영하는 비용을 함께 나눠 주고 있어요.", "goal_done": "목표를 달성했어요! 이곳을 이어 가게 해 주셔서 고마워요.", "goal_of": "동반자 {n} / {m}명", "perday": "하루에 약 {x}예요.", "tr_left": "무료 체험이 {d}일 후에 끝나요. 플래너, 스터디 그룹, 주간 순위를 계속 쓰려면 동반자가 되어 주세요.", "tr_left1": "무료 체험이 오늘이나 내일 끝나요. 플래너, 스터디 그룹, 주간 순위를 계속 쓰려면 동반자가 되어 주세요.", "tr_cta": "동반자 플랜 보기", "mjs_write": "이 정거장에 글 남기기"}, "zh": {"pl_prev_week": "上一周", "pl_next_week": "下一周", "comp_perk5": "实时学习小组：用实时计时器看看现在谁在学习，并冲击每周专注排行榜", "comp_perk6": "专注室内专注时长不限，没有每日上限", "grp_title": "学习小组", "bg_fx": "背景特效", "fx_galaxy": "银河", "fx_clouds": "云朵", "fx_petals": "花瓣", "fx_fireflies": "萤火虫", "fx_off": "关闭", "trial_title": "有试用码吗？", "trial_sub": "输入试用码，即可限时免费体验同伴权益（每周计划表、不限时专注）。每个账号只能试用一次。", "trial_ph": "例如：TRY-ABCD-1234", "trial_btn": "激活", "trial_login": "请先登录再使用试用码。", "trial_bad": "该试用码无效、已过期或已用完次数。", "trial_used": "该账号已经试用过了。", "trial_ok": "试用已开启！可使用至 {d}。", "trial_active": "试用有效期至 {d}。", "trial_over": "您的试用已结束。成为同伴即可继续使用这些权益。", "goal_title": "让网站和学习小组持续运转", "goal_note": "每位同伴都在分担网站和学习小组的运营成本。", "goal_done": "目标达成！感谢你让这里一直亮着灯。", "goal_of": "同伴 {n} / {m} 人", "perday": "每天大约 {x}。", "tr_left": "免费试用还剩 {d} 天。成为同伴即可继续使用计划表、学习小组和每周排名。", "tr_left1": "免费试用将于今天或明天结束。成为同伴即可继续使用计划表、学习小组和每周排名。", "tr_cta": "查看同伴计划", "mjs_write": "为这一站写点什么"}, "fr": {"pl_prev_week": "Semaine précédente", "pl_next_week": "Semaine suivante", "comp_perk5": "Groupe d'étude en direct : voyez qui étudie en ce moment avec les minuteurs en direct, et grimpez dans le classement hebdomadaire de concentration", "comp_perk6": "Temps de concentration illimité dans le Focus room, sans plafond quotidien", "grp_title": "Groupe d'étude", "bg_fx": "Effet d'arrière-plan", "fx_galaxy": "Galaxie", "fx_clouds": "Nuages", "fx_petals": "Pétales", "fx_fireflies": "Lucioles", "fx_off": "Désactivé", "trial_title": "Vous avez un code d'essai ?", "trial_sub": "Saisissez-le pour essayer gratuitement, pendant une durée limitée, les avantages Compagnon (planificateur hebdomadaire, concentration illimitée). Chaque compte ne peut faire qu'un seul essai.", "trial_ph": "ex. TRY-ABCD-1234", "trial_btn": "Activer", "trial_login": "Connectez-vous pour utiliser un code d'essai.", "trial_bad": "Ce code n'est pas valide, a expiré ou n'a plus d'utilisations.", "trial_used": "Ce compte a déjà utilisé un essai.", "trial_ok": "Essai activé ! Profitez-en jusqu'au {d}.", "trial_active": "Votre essai est actif jusqu'au {d}.", "trial_over": "Votre essai est terminé. Devenez compagnon pour continuer à profiter de ces avantages.", "goal_title": "Pour faire vivre le site et le groupe d'étude", "goal_note": "Chaque compagnon aide à couvrir les frais pour faire vivre le site et le groupe d'étude.", "goal_done": "Objectif atteint. Merci de faire vivre cet endroit !", "goal_of": "{n} / {m} compagnons", "perday": "Soit environ {x} par jour.", "tr_left": "Votre essai gratuit se termine dans {d} jours. Devenez compagnon pour garder le planificateur, le groupe d'étude et votre rang hebdomadaire.", "tr_left1": "Votre essai gratuit se termine aujourd'hui ou demain. Devenez compagnon pour garder le planificateur, le groupe d'étude et votre rang hebdomadaire.", "tr_cta": "Voir l'offre Compagnon", "mjs_write": "Écrire quelque chose pour cette étape"}, "es": {"pl_prev_week": "Semana anterior", "pl_next_week": "Semana siguiente", "comp_perk5": "Grupo de estudio en vivo: mira quién estudia ahora mismo con temporizadores en vivo y sube en el ranking semanal de enfoque", "comp_perk6": "Tiempo de enfoque ilimitado en la sala de enfoque, sin límite diario", "grp_title": "Grupo de estudio", "bg_fx": "Efecto de fondo", "fx_galaxy": "Galaxia", "fx_clouds": "Nubes", "fx_petals": "Pétalos", "fx_fireflies": "Luciérnagas", "fx_off": "Desactivado", "trial_title": "¿Tienes un código de prueba?", "trial_sub": "Introdúcelo para probar gratis, por tiempo limitado, las ventajas de Acompañante (planificador semanal, enfoque ilimitado). Cada cuenta solo puede usar una prueba.", "trial_ph": "p. ej. TRY-ABCD-1234", "trial_btn": "Activar", "trial_login": "Inicia sesión para usar un código de prueba.", "trial_bad": "Este código no es válido, ha caducado o ya no tiene usos.", "trial_used": "Esta cuenta ya usó una prueba.", "trial_ok": "¡Prueba activada! Disfrútala hasta el {d}.", "trial_active": "Tu prueba está activa hasta el {d}.", "trial_over": "Tu prueba ha terminado. Conviértete en acompañante para seguir disfrutando de estas ventajas.", "goal_title": "Para mantener el sitio y el grupo de estudio", "goal_note": "Cada acompañante ayuda a cubrir el coste de mantener el sitio y el grupo de estudio.", "goal_done": "¡Objetivo alcanzado! Gracias por mantener vivo este lugar.", "goal_of": "{n} / {m} acompañantes", "perday": "Son unos {x} al día.", "tr_left": "Tu prueba gratuita termina en {d} días. Hazte acompañante para conservar el planificador, el grupo de estudio y tu puesto semanal.", "tr_left1": "Tu prueba gratuita termina hoy o mañana. Hazte acompañante para conservar el planificador, el grupo de estudio y tu puesto semanal.", "tr_cta": "Ver el plan de Acompañante", "mjs_write": "Escribe algo para esta parada"}, "hi": {"pl_prev_week": "पिछला सप्ताह", "pl_next_week": "अगला सप्ताह", "comp_perk5": "लाइव स्टडी ग्रुप: लाइव टाइमर के साथ देखें कि अभी कौन पढ़ रहा है, और साप्ताहिक फोकस लीडरबोर्ड में ऊपर चढ़ें", "comp_perk6": "फोकस रूम में असीमित फोकस समय, रोज़ाना की कोई सीमा नहीं", "grp_title": "स्टडी ग्रुप", "bg_fx": "बैकग्राउंड इफ़ेक्ट", "fx_galaxy": "आकाशगंगा", "fx_clouds": "बादल", "fx_petals": "फूलों की पंखुड़ियाँ", "fx_fireflies": "जुगनू", "fx_off": "बंद", "trial_title": "क्या आपके पास ट्रायल कोड है?", "trial_sub": "कोड डालकर साथी के फ़ायदे (साप्ताहिक प्लानर, असीमित फोकस) कुछ समय के लिए मुफ़्त में आज़माएँ। हर अकाउंट एक ही बार ट्रायल ले सकता है।", "trial_ph": "जैसे: TRY-ABCD-1234", "trial_btn": "चालू करें", "trial_login": "ट्रायल कोड इस्तेमाल करने के लिए साइन इन करें।", "trial_bad": "यह कोड मान्य नहीं है, एक्सपायर हो चुका है या इसके उपयोग खत्म हो गए हैं।", "trial_used": "इस अकाउंट ने पहले ही ट्रायल ले लिया है।", "trial_ok": "ट्रायल चालू हो गया! {d} तक इस्तेमाल करें।", "trial_active": "आपका ट्रायल {d} तक चालू है।", "trial_over": "आपका ट्रायल खत्म हो गया है। इन फ़ायदों के लिए साथी बनें।", "goal_title": "साइट और स्टडी ग्रुप को चलाए रखने के लिए", "goal_note": "हर साथी साइट और स्टडी ग्रुप को चलाने का खर्च उठाने में मदद करता है।", "goal_done": "लक्ष्य पूरा हुआ! इस जगह को चलाए रखने के लिए धन्यवाद!", "goal_of": "{n} / {m} साथी", "perday": "यह रोज़ लगभग {x} पड़ता है।", "tr_left": "आपका मुफ़्त ट्रायल {d} दिन में खत्म होगा। प्लानर, स्टडी ग्रुप और साप्ताहिक रैंक रखने के लिए साथी बनें।", "tr_left1": "आपका मुफ़्त ट्रायल आज या कल खत्म होगा। प्लानर, स्टडी ग्रुप और साप्ताहिक रैंक रखने के लिए साथी बनें।", "tr_cta": "साथी प्लान देखें", "mjs_write": "इस पड़ाव के लिए कुछ लिखें"}};
  Object.keys(B).forEach(l => { I18N[l] = I18N[l] || {}; Object.keys(B[l]).forEach(k => { if (I18N[l][k] == null) I18N[l][k] = B[l][k]; }); });
})();

/* Hộp thư: thông báo admin gửi khi có sự cố / cần liên lạc, và trò chuyện hai chiều với admin (core.js → IB, nút phong bì ở thanh trên) */
(function () {
  const IBX = {
    en:{ ib_blocked:"Messaging is turned off for your account. If you need help, please contact Ép Study Room by email.", ib_verify:"Please verify your email to message Ép Study Room. Check your inbox (and Spam), then reload the page.", ib_verify_btn:"Resend verification email", ib_auto:"auto-reply", ib_title:"Messages", ib_sub:"Chat with Ép Study Room and read notices about issues and updates.", ib_tab_chat:"Chat", ib_tab_news:"Notices", ib_new:"New notice", ib_new_reply:"Ép Study Room replied to you", ib_unread:"Unread", ib_empty:"No notices yet.", ib_k_urgent:"Urgent", ib_k_issue:"Issue", ib_k_info:"Notice", ib_reply:"Reply", ib_about:"About “{t}”:", ib_chat_ph:"Write a message…", ib_chat_hint:"Only the site owner reads this chat. Ctrl + Enter to send.", ib_chat_empty:"No messages yet. Write here if something is wrong or you need help; the site owner will reply in this chat.", ib_send:"Send", ib_slow:"You're sending a bit fast. Wait a few seconds and try again.", ib_cap:"You've reached today's message limit. You can send more tomorrow.", ib_send_err:"Could not send. Check your connection and try again." },
    vi:{ ib_blocked:"Tài khoản của bạn tạm thời không thể gửi tin nhắn. Nếu cần hỗ trợ, bạn vui lòng liên hệ Ép Study Room qua email nhé.", ib_verify:"Bạn xác minh email để nhắn tin cho Ép Study Room nhé. Mở hộp thư (cả mục Spam), bấm link xác minh rồi tải lại trang.", ib_verify_btn:"Gửi lại email xác minh", ib_auto:"tin tự động", ib_title:"Tin nhắn", ib_sub:"Trò chuyện với Ép Study Room và xem thông báo về sự cố, cập nhật.", ib_tab_chat:"Trò chuyện", ib_tab_news:"Thông báo", ib_new:"Thông báo mới", ib_new_reply:"Ép Study Room vừa trả lời bạn", ib_unread:"Chưa đọc", ib_empty:"Chưa có thông báo nào.", ib_k_urgent:"Khẩn", ib_k_issue:"Sự cố", ib_k_info:"Thông báo", ib_reply:"Trả lời", ib_about:"Về tin “{t}”:", ib_chat_ph:"Viết tin nhắn…", ib_chat_hint:"Chỉ chủ trang đọc được cuộc trò chuyện này. Ctrl + Enter để gửi.", ib_chat_empty:"Chưa có tin nào. Có gì chưa ổn hay cần giúp, bạn cứ nhắn ở đây, chủ trang sẽ trả lời ngay trong cuộc trò chuyện này.", ib_send:"Gửi", ib_slow:"Bạn gửi hơi nhanh, đợi vài giây rồi gửi tiếp nhé.", ib_cap:"Hôm nay bạn đã gửi đủ số tin tối đa. Ngày mai bạn nhắn tiếp được nhé.", ib_send_err:"Chưa gửi được. Kiểm tra mạng rồi thử lại nhé." },
    hi:{ ib_blocked:"आपके खाते के लिए संदेश भेजना बंद है। मदद चाहिए तो कृपया ईमेल से Ép Study Room से संपर्क करें।", ib_verify:"Ép Study Room को संदेश भेजने के लिए अपना ईमेल सत्यापित करें। इनबॉक्स (और स्पैम) देखें, फिर पेज रीलोड करें।", ib_verify_btn:"सत्यापन ईमेल फिर भेजें", ib_auto:"स्वचालित जवाब", ib_title:"संदेश", ib_sub:"Ép Study Room से चैट करें और समस्याओं व अपडेट की सूचनाएँ पढ़ें।", ib_tab_chat:"चैट", ib_tab_news:"सूचनाएँ", ib_new:"नई सूचना", ib_new_reply:"Ép Study Room ने आपको जवाब दिया", ib_unread:"अपठित", ib_empty:"अभी कोई सूचना नहीं।", ib_k_urgent:"ज़रूरी", ib_k_issue:"समस्या", ib_k_info:"सूचना", ib_reply:"जवाब", ib_about:"“{t}” के बारे में:", ib_chat_ph:"संदेश लिखें…", ib_chat_hint:"यह चैट केवल साइट मालिक पढ़ते हैं। भेजने के लिए Ctrl + Enter।", ib_chat_empty:"अभी कोई संदेश नहीं। कुछ गड़बड़ हो या मदद चाहिए तो यहाँ लिखें, साइट मालिक इसी चैट में जवाब देंगे।", ib_send:"भेजें", ib_slow:"आप थोड़ा जल्दी भेज रहे हैं। कुछ सेकंड रुककर फिर भेजें।", ib_cap:"आज की संदेश सीमा पूरी हो गई। कल फिर भेज सकते हैं।", ib_send_err:"भेजा नहीं जा सका। कनेक्शन जाँचें और फिर कोशिश करें।" },
    ja:{ ib_blocked:"このアカウントではメッセージを送信できません。お困りの場合はメールで Ép Study Room にご連絡ください。", ib_verify:"Ép Study Room にメッセージを送るにはメール認証が必要です。受信トレイ（迷惑メールも）を確認し、ページを再読み込みしてください。", ib_verify_btn:"認証メールを再送", ib_auto:"自動返信", ib_title:"メッセージ", ib_sub:"Ép Study Room とのチャットと、不具合・更新のお知らせ。", ib_tab_chat:"チャット", ib_tab_news:"お知らせ", ib_new:"新しいお知らせ", ib_new_reply:"Ép Study Room から返信がありました", ib_unread:"未読", ib_empty:"まだお知らせはありません。", ib_k_urgent:"緊急", ib_k_issue:"不具合", ib_k_info:"お知らせ", ib_reply:"返信", ib_about:"「{t}」について：", ib_chat_ph:"メッセージを書く…", ib_chat_hint:"このチャットは運営者だけが読めます。Ctrl + Enter で送信。", ib_chat_empty:"まだメッセージはありません。困ったことがあればここに書いてください。運営者がこのチャットで返信します。", ib_send:"送信", ib_slow:"送信が少し速すぎます。数秒待ってからもう一度どうぞ。", ib_cap:"今日送れるメッセージの上限に達しました。また明日どうぞ。", ib_send_err:"送信できませんでした。接続を確認してもう一度お試しください。" },
    ko:{ ib_blocked:"이 계정은 메시지를 보낼 수 없어요. 도움이 필요하면 이메일로 Ép Study Room에 연락해 주세요.", ib_verify:"Ép Study Room에 메시지를 보내려면 이메일 인증이 필요해요. 받은편지함(스팸 포함)을 확인한 뒤 페이지를 새로고침하세요.", ib_verify_btn:"인증 메일 다시 보내기", ib_auto:"자동 답장", ib_title:"메시지", ib_sub:"Ép Study Room과 채팅하고 문제·업데이트 공지를 확인하세요.", ib_tab_chat:"채팅", ib_tab_news:"공지", ib_new:"새 공지", ib_new_reply:"Ép Study Room이 답장했어요", ib_unread:"읽지 않음", ib_empty:"아직 공지가 없어요.", ib_k_urgent:"긴급", ib_k_issue:"문제", ib_k_info:"공지", ib_reply:"답장", ib_about:"“{t}” 관련:", ib_chat_ph:"메시지 쓰기…", ib_chat_hint:"이 채팅은 운영자만 읽어요. Ctrl + Enter로 보내기.", ib_chat_empty:"아직 메시지가 없어요. 문제가 있거나 도움이 필요하면 여기에 써 주세요. 운영자가 이 채팅에서 답장해요.", ib_send:"보내기", ib_slow:"조금 빨리 보내고 있어요. 몇 초 뒤에 다시 보내 주세요.", ib_cap:"오늘 보낼 수 있는 메시지를 모두 썼어요. 내일 다시 보낼 수 있어요.", ib_send_err:"보내지 못했어요. 연결을 확인하고 다시 시도해 주세요." },
    zh:{ ib_blocked:"你的账号暂时无法发送消息。如需帮助，请通过邮件联系 Ép Study Room。", ib_verify:"请先验证邮箱才能给 Ép Study Room 发消息。查看收件箱（包括垃圾邮件），然后刷新页面。", ib_verify_btn:"重新发送验证邮件", ib_auto:"自动回复", ib_title:"消息", ib_sub:"与 Ép Study Room 聊天，并查看故障与更新通知。", ib_tab_chat:"聊天", ib_tab_news:"通知", ib_new:"新通知", ib_new_reply:"Ép Study Room 回复了你", ib_unread:"未读", ib_empty:"还没有通知。", ib_k_urgent:"紧急", ib_k_issue:"故障", ib_k_info:"通知", ib_reply:"回复", ib_about:"关于“{t}”：", ib_chat_ph:"写消息…", ib_chat_hint:"只有站长能看到这段聊天。Ctrl + Enter 发送。", ib_chat_empty:"还没有消息。遇到问题或需要帮助就在这里留言，站长会在这里回复你。", ib_send:"发送", ib_slow:"发送得有点快，请等几秒再发。", ib_cap:"今天的消息数已达上限，明天可以继续发送。", ib_send_err:"发送失败，请检查网络后重试。" },
    fr:{ ib_blocked:"L’envoi de messages est désactivé pour votre compte. Pour toute aide, contactez Ép Study Room par e-mail.", ib_verify:"Vérifiez votre e-mail pour écrire à Ép Study Room. Consultez votre boîte (et les spams), puis rechargez la page.", ib_verify_btn:"Renvoyer l’e-mail de vérification", ib_auto:"réponse automatique", ib_title:"Messages", ib_sub:"Discutez avec Ép Study Room et lisez les avis sur les incidents et nouveautés.", ib_tab_chat:"Discussion", ib_tab_news:"Avis", ib_new:"Nouvel avis", ib_new_reply:"Ép Study Room vous a répondu", ib_unread:"Non lu", ib_empty:"Aucun avis pour l'instant.", ib_k_urgent:"Urgent", ib_k_issue:"Incident", ib_k_info:"Info", ib_reply:"Répondre", ib_about:"À propos de « {t} » :", ib_chat_ph:"Écrire un message…", ib_chat_hint:"Seul le propriétaire du site lit cette discussion. Ctrl + Entrée pour envoyer.", ib_chat_empty:"Aucun message pour l'instant. Écrivez ici en cas de souci ou si vous avez besoin d'aide ; le propriétaire répondra ici.", ib_send:"Envoyer", ib_slow:"Vous envoyez un peu vite. Patientez quelques secondes.", ib_cap:"Limite de messages du jour atteinte. Vous pourrez en envoyer demain.", ib_send_err:"Envoi impossible. Vérifiez la connexion et réessayez." },
    es:{ ib_blocked:"El envío de mensajes está desactivado para tu cuenta. Si necesitas ayuda, escribe a Ép Study Room por correo.", ib_verify:"Verifica tu correo para escribir a Ép Study Room. Revisa tu bandeja (y spam) y recarga la página.", ib_verify_btn:"Reenviar correo de verificación", ib_auto:"respuesta automática", ib_title:"Mensajes", ib_sub:"Chatea con Ép Study Room y lee avisos sobre incidencias y novedades.", ib_tab_chat:"Chat", ib_tab_news:"Avisos", ib_new:"Aviso nuevo", ib_new_reply:"Ép Study Room te respondió", ib_unread:"No leído", ib_empty:"Aún no hay avisos.", ib_k_urgent:"Urgente", ib_k_issue:"Incidencia", ib_k_info:"Aviso", ib_reply:"Responder", ib_about:"Sobre «{t}»:", ib_chat_ph:"Escribe un mensaje…", ib_chat_hint:"Solo el dueño del sitio lee este chat. Ctrl + Enter para enviar.", ib_chat_empty:"Aún no hay mensajes. Escribe aquí si algo falla o necesitas ayuda; el dueño del sitio responderá en este chat.", ib_send:"Enviar", ib_slow:"Estás enviando un poco rápido. Espera unos segundos.", ib_cap:"Llegaste al límite de mensajes de hoy. Podrás enviar más mañana.", ib_send_err:"No se pudo enviar. Revisa la conexión e inténtalo de nuevo." }
  };
  Object.keys(IBX).forEach(l => { I18N[l] = I18N[l] || {}; Object.assign(I18N[l], IBX[l]); });
})();
