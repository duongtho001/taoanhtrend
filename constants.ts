import { TrendPreset } from './types';

export const TREND_PRESETS: TrendPreset[] = [
  {
    id: "co-trang",
    name: "Cổ Trang / Kiếm Hiệp",
    hotScore: 99,
    style: "digital art painting, traditional Vietnamese/Chinese ink wash style, epic fantasy, detailed costume",
    bgPrompt: "Place the person into an ancient Vietnamese or Chinese fantasy world. The scene could be a serene bamboo forest with mist, a majestic palace from an ancient dynasty, or a mountain peak with flowing waterfalls, in the style of a martial arts movie.",
    overlays: ["drifting cherry blossom petals", "wisps of mist", "soft cinematic glow"],
    stickers: ["an ancient sword", "a flowing silk robe", "an ornate hairpin"],
    colorLUT: "a desaturated, cinematic color palette with muted earth tones and a single vibrant color accent like red",
    poseGuide: "a heroic martial arts stance, a graceful and elegant pose, looking thoughtfully into the distance",
    captionTemplates: [
      "Lãng tử phiêu du giữa chốn giang hồ.",
      "Một thoáng mộng mơ về thời xa xưa.",
      "Khí chất anh hùng, đâu cần nói nhiều.",
      "Nhất kiếm bình thiên hạ.",
      "Hồng trần như mộng, người tỉnh mộng tan."
    ],
    hashtags: ["#cotrang", "#kiemhiep", "#phimcotrang", "#xuyenkhong", "#giangho", "#anhhung", "#mynhan", "#hoatrang", "#cungdau"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/cotrang/400/500",
    regenerationSuggestions: [
      "Thử trang phục khác: một bộ áo giáp chiến binh.",
      "Bối cảnh khác: trên lưng ngựa giữa chiến trường.",
      "Tư thế khác: đang múa kiếm uyển chuyển."
    ],
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Tương Lai",
    hotScore: 98,
    style: "cyberpunk aesthetic, futuristic, neon-drenched, Blade Runner style, highly detailed digital art",
    bgPrompt: "Transform the person into a cyberpunk character in a futuristic megacity like Night City. The background should be filled with towering skyscrapers, holographic advertisements, flying vehicles, and neon lights reflecting on wet streets.",
    overlays: ["holographic UI elements", "glitch effects", "neon light reflections"],
    stickers: ["cybernetic implants", "futuristic visor or glasses", "a neon jacket"],
    colorLUT: "a high-contrast color palette with dominant neon colors like magenta, cyan, and electric blue against a dark, gritty background",
    poseGuide: "a confident, rebellious pose, leaning against a neon-lit wall, looking cool and determined",
    captionTemplates: [
      "Chào mừng đến với tương lai.",
      "Thành phố này không bao giờ ngủ.",
      "Sống nhanh, sống chất.",
      "Nổi loạn trong thế giới số.",
      "Giữa những ánh đèn neon."
    ],
    hashtags: ["#cyberpunk", "#tuonglai", "#neon", "#scifi", "#nightcity", " #futuristic", "#congnghe", "#dystopian", "#AI"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/cyberpunk/400/500",
    regenerationSuggestions: [
      "Thử trang phục khác: một chiếc áo khoác da hầm hố.",
      "Bối cảnh khác: ngồi trên một chiếc moto bay.",
      "Tư thế khác: một hacker đang làm việc với các màn hình ảo."
    ],
  },
  {
    id: "tong-tai",
    name: "Tổng tài",
    hotScore: 98,
    style: "corporate cinematic, sharp focus, high contrast",
    bgPrompt: "a luxurious office at night with a city night bokeh background view from a high-rise window",
    overlays: ["subtle neon light streaks", "lens flare"],
    stickers: ["a modern necktie", "a luxury watch"],
    colorLUT: "a cool, bluish, moody color grading",
    poseGuide: "standing confidently, half-body shot, looking away from camera",
    captionTemplates: [
      "Quyền lực không nằm ở lời nói, mà ở khí chất.",
      "Thế giới này, tôi nắm trong tay.",
      "Đêm nay, thành phố này là của tôi.",
      "Đằng sau sự im lặng là một kế hoạch lớn.",
      "Phong thái của người dẫn đầu."
    ],
    hashtags: ["#tongtai", "#soaica", "#cinematic", "#doanhnhan", "#phongcach", "#chutich", "#luxurylifestyle", "#citylights", "#boss", "#CEO"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/tongtai/400/500",
    regenerationSuggestions: [
      "Thử trang phục khác: một bộ vest tuxedo sang trọng.",
      "Bối cảnh khác: đang bước xuống từ phi cơ riêng.",
      "Tư thế khác: ngồi trên ghế chủ tịch đầy quyền lực."
    ],
  },
    {
    id: "luxury-lifestyle",
    name: "Phong cách sang chảnh",
    hotScore: 97,
    style: "ultra-realistic, high-fashion magazine style, glossy finish",
    bgPrompt: "Place the person from the photo into a luxury setting. The scene could be them posing next to a supercar (like a Lamborghini or Ferrari) in front of a modern mansion, or dining in a Michelin-star restaurant with an elegant interior, or confidently walking out of a 5-star hotel lobby.",
    overlays: ["subtle lens flare", "glossy reflection effect"],
    stickers: ["a luxury watch on the wrist", "designer sunglasses", "a high-end handbag"],
    colorLUT: "a crisp, high-contrast color grading with deep blacks and vibrant colors",
    poseGuide: "leaning against a car, confident pose, looking powerful and successful",
    captionTemplates: [
      "Đẳng cấp là mãi mãi.",
      "Làm việc chăm chỉ, hưởng thụ xứng đáng.",
      "Cuộc sống bạn mơ ước.",
      "Không phải là khoe khoang, đó là phong cách sống.",
      "Chất lượng hơn số lượng."
    ],
    hashtags: ["#luxury", "#sieuxe", "#richkid", "#sangchanh", "#luxurylifestyle", "#supercar", "#dangcap", "#thanhcong", "#bosslife", "#checkin"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/luxury/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: trên một du thuyền sang trọng.",
      "Trang phục khác: một bộ váy dạ hội lộng lẫy.",
      "Hoạt động khác: đang chơi golf tại một sân golf cao cấp."
    ],
  },
  {
    id: "romantic-couple",
    name: "Cặp đôi lãng mạn",
    hotScore: 96,
    style: "romantic, dreamy, cinematic, soft focus",
    bgPrompt: "Start with a user-provided photo of a couple. Place the couple from the original photo into a new, beautiful romantic scene. The scene could be a surprise marriage proposal on a beach at sunset, or traveling together in Paris with the Eiffel Tower in the background, or a cozy moment by a fireplace in a mountain cabin. Ensure the interaction between the two people looks natural and romantic.",
    overlays: ["soft light flares", "dreamy bokeh hearts", "golden hour glow"],
    stickers: ["matching outfits", "a bouquet of roses"],
    colorLUT: "a warm, golden-hour color grading",
    poseGuide: "holding hands, looking at each other lovingly, a surprise hug from behind",
    captionTemplates: [
      "Cùng nhau đi khắp thế gian.",
      "Thế giới của anh/em thu nhỏ lại bằng một người.",
      "Khoảnh khắc này là mãi mãi.",
      "Tình yêu là một chuyến phiêu lưu tuyệt vời.",
      "Em đồng ý! ❤️"
    ],
    hashtags: ["#capdoi", "#langman", "#tinhyeu", "#couplegoals", "#henho", "#dulich", "#love", "#romantic", "#proposal", "#eiffeltower"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/couple/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: một buổi picnic dưới tháp Eiffel.",
      "Trang phục khác: trang phục cưới lãng mạn.",
      "Hoạt động khác: đang khiêu vũ dưới ánh nến."
    ],
  },
  {
    id: "mua-dong",
    name: "Mùa đông",
    hotScore: 95,
    style: "snowy cozy, soft focus, film grain",
    bgPrompt: "a charming winter street in Europe with gentle snowfall and warm lights from shops",
    overlays: ["gentle snow particles", "warm breath vapor"],
    stickers: ["a cozy knitted scarf", "a beanie hat"],
    colorLUT: "a cool, soft color grading with warm highlights",
    poseGuide: "holding a warm cup, half-body, looking at the camera with a gentle smile",
    captionTemplates: [
      "Mùa đông không lạnh vì có... một chiếc ảnh đẹp.",
      "Giữ ấm tâm hồn giữa ngày đông giá lạnh.",
      "Góc phố mùa đông, nơi thời gian chậm lại.",
      "Ấm áp theo cách riêng của bạn.",
      "Để gió đông cuốn đi mọi muộn phiền."
    ],
    hashtags: ["#muadong", "#wintervibes", "#cozy", "#tuyetroi", "#amap", "#streetstyle", "#khonglanh", "#checkinvietnam", "#dalat", "#sapa"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/muadong/400/500",
    regenerationSuggestions: [
      "Trang phục khác: một chiếc áo len cổ lọ ấm áp.",
      "Bối cảnh khác: bên trong một quán cà phê ấm cúng.",
      "Hoạt động khác: đang nặn người tuyết."
    ],
  },
  {
    id: "hoc-sinh",
    name: "Học sinh / Thanh xuân",
    hotScore: 94,
    style: "anime-inspired, soft, bright, clean aesthetic",
    bgPrompt: "a beautiful schoolyard during cherry blossom season, or a sunlit classroom with wooden desks, or a library filled with books.",
    overlays: ["sun flare", "soft light particles", "cherry blossom petals"],
    stickers: ["a school uniform (like a white shirt and plaid skirt/trousers)", "a book or notebook", "a backpack"],
    colorLUT: "a bright, slightly desaturated color palette with pastel tones",
    poseGuide: "reading a book under a tree, walking and laughing with friends, looking out a classroom window thoughtfully",
    captionTemplates: [
      "Tuổi thanh xuân giống như một cơn mưa rào.",
      "Ngày ấy bạn và tôi.",
      "Ký ức sân trường.",
      "Trở lại những ngày tháng vô tư nhất.",
      "Tà áo dài trắng, nét đẹp tinh khôi."
    ],
    hashtags: ["#thanhxuan", "#hocsinh", "#tuoihoctro", "#schoollife", "#kyniem", "#aodai", "#thanhxuanvuontruong", "#trovetuoi thơ", "#friends"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/hocsinh/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: trên sân thượng của trường học.",
      "Trang phục khác: áo dài trắng truyền thống.",
      "Hoạt động khác: đang chơi bóng rổ ở sân trường."
    ]
  },
  {
    id: "da-lat",
    name: "Nàng thơ Đà Lạt",
    hotScore: 93,
    style: "vintage film photography, dreamy, nostalgic, soft focus",
    bgPrompt: "a romantic and poetic scene in Da Lat. This could be a misty pine forest in the morning, a vibrant flower garden, or in front of an old French villa.",
    overlays: ["light leaks", "film grain", "morning mist"],
    stickers: ["a vintage dress", "a bouquet of wildflowers", "a straw hat"],
    colorLUT: "a warm, vintage color grading with faded greens and soft highlights",
    poseGuide: "a gentle and thoughtful pose, holding flowers, looking away dreamily, sitting on a wooden bench",
    captionTemplates: [
      "Đà Lạt mộng mơ, níu chân kẻ lữ hành.",
      "Lạc giữa rừng thông.",
      "Một chút bình yên, một chút thơ.",
      "Nơi để chữa lành tâm hồn.",
      "Thành phố ngàn hoa."
    ],
    hashtags: ["#dalat", "#nangtho", "#vintage", "#mongmo", "#thanhphobuon", "#checkindalat", "#pineforest", "#lovestory", "#binhyen", "#healing"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/dalat/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: bên cạnh Hồ Xuân Hương.",
      "Trang phục khác: một chiếc áo len ấm áp.",
      "Hoạt động khác: đang đạp xe quanh hồ."
    ]
  },
  {
    id: "tuyet-roi",
    name: "Tuyết rơi",
    hotScore: 92,
    style: "dramatic, motion blur on snowflakes",
    bgPrompt: "a serene forest during a heavy snowfall, creating a white winter wonderland",
    overlays: ["heavy snow particles with motion blur", "frost on the edges of the frame"],
    stickers: ["a warm woolen glove", "a red berry branch"],
    colorLUT: "a monochrome blueish tint",
    poseGuide: "looking up at the sky, capturing falling snow, centered",
    captionTemplates: [
      "Lạc giữa miền tuyết trắng.",
      "Bông tuyết đầu mùa, mang theo lời ước nguyện.",
      "Khoảnh khắc diệu kỳ khi tuyết rơi.",
      "Để tâm hồn bay bổng cùng những bông tuyết.",
      "Vẻ đẹp tinh khôi của mùa đông."
    ],
    hashtags: ["#tuyetroi", "#snowfalling", "#winterwonderland", "#letitsnow", "#firstsnow", "#magical", "#muadong", "#checkin", "#vietnam", "#cold"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/tuyetroi/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: tại một khu trượt tuyết trên núi cao.",
      "Trang phục khác: bộ đồ trượt tuyết sặc sỡ.",
      "Tư thế khác: đang trượt tuyết hoặc ném bóng tuyết."
    ],
  },
  {
    id: "beach-vibes",
    name: "Vibes bãi biển",
    hotScore: 91,
    style: "vibrant, sunny, high-saturation, tropical",
    bgPrompt: "a beautiful tropical beach with clear blue water and white sand. The scene could be at sunset with golden light, or during a bright sunny day.",
    overlays: ["lens flare from the sun", "water splashes"],
    stickers: ["a surfboard", "sunglasses", "a coconut drink"],
    colorLUT: "a vibrant, high-contrast color grading with bright cyans and warm oranges",
    poseGuide: "a playful and relaxed pose, walking along the shore, sitting on the sand looking at the ocean, playing with water",
    captionTemplates: [
      "Vitamin Sea.",
      "Gọi nắng, gọi gió, gọi hè về.",
      "Bỏ lại deadline, chạy về với biển.",
      "Bình yên là một bờ vai, à không, là một bãi biển.",
      "Sóng vỗ về hay em vỗ về?"
    ],
    hashtags: ["#beach", "#summer", "#bien", "#muahe", "#dulich", "#vitaminsea", "#tropical", "#holiday", "#checkinvietnam", "#sunset"],
    nsfwPolicy: "moderate",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/beach/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: tại một bữa tiệc lửa trại trên bãi biển.",
      "Trang phục khác: bikini hoặc đồ bơi.",
      "Hoạt động khác: đang chơi bóng chuyền bãi biển."
    ]
  },
  {
    id: "viking-warrior",
    name: "Chiến binh Viking",
    hotScore: 90,
    style: "epic fantasy, gritty, cinematic, highly detailed, dramatic lighting",
    bgPrompt: "an epic and rugged northern landscape. The scene could be snowy mountains, a stormy sea with a longship, or an ancient battlefield after a fight.",
    overlays: ["snow particles", "battle smoke", "rain"],
    stickers: ["a Viking battle axe or shield", "braided hair with beads", "war paint on the face"],
    colorLUT: "a desaturated, cool color grading with high contrast and moody tones",
    poseGuide: "a powerful and fierce pose, holding a weapon, letting out a battle cry, looking determined into the horizon",
    captionTemplates: [
      "Valhalla is calling.",
      "Sinh ra để chiến đấu.",
      "Không lùi bước, không đầu hàng.",
      "Cơn thịnh nộ của phương Bắc.",
      "Trong huyết quản của một chiến binh."
    ],
    hashtags: ["#viking", "#warrior", "#norsemythology", "#valhalla", "#chienbinh", "#epic", "#fantasy", "#strength", "#battle", "#north"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/viking/400/500",
    regenerationSuggestions: [
      "Trang phục khác: áo giáp da và lông thú.",
      "Bối cảnh khác: trên một chiếc thuyền dài của người Viking.",
      "Hành động khác: đang rèn vũ khí."
    ]
  },
  {
    id: "noel",
    name: "Noel",
    hotScore: 88,
    style: "festive warm, joyful, bokeh lights",
    bgPrompt: "a bustling Christmas market at night, full of colorful lights and decorations",
    overlays: ["glowing bokeh lights", "golden sparkles"],
    stickers: ["a Santa hat", "reindeer antlers", "a string of Christmas lights"],
    colorLUT: "a warm, festive color grading with rich reds and greens",
    poseGuide: "smiling, holding a small gift, surrounded by festive atmosphere",
    captionTemplates: [
      "Giáng sinh an lành, ngập tràn yêu thương.",
      "Merry Christmas! Mùa yêu thương đã về.",
      "Hoà mình vào không khí lễ hội cuối năm.",
      "Điều ước đêm Giáng Sinh của bạn là gì?",
      "Jingle bells, jingle all the way!"
    ],
    hashtags: ["#noel", "#giangsinh", "#christmas", "#merrychristmas", "#lehoi", "#xmas", "#festive", "#holidayseason", "#anlanh", "#yeuthuong"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/noel/400/500",
    regenerationSuggestions: [
        "Bối cảnh khác: trong một căn phòng được trang trí lộng lẫy.",
        "Trang phục khác: một chiếc áo len Giáng sinh.",
        "Hoạt động khác: đang mở một hộp quà."
    ],
  },
  {
    id: "astronaut",
    name: "Phi hành gia",
    hotScore: 87,
    style: "sci-fi, realistic, awe-inspiring, cinematic",
    bgPrompt: "deep space with a stunning view of Earth from the Moon, or the surface of Mars with its red landscape, or inside a futuristic spaceship cockpit.",
    overlays: ["lens flare from a distant star", "holographic UI elements", "nebula in the background"],
    stickers: ["an astronaut helmet with reflection", "a flag (e.g., Vietnamese flag)", "a futuristic tool"],
    colorLUT: "a deep, high-contrast color grading with deep blacks and vibrant blues or reds",
    poseGuide: "floating in zero-gravity, planting a flag on a planet's surface, looking out a spaceship window at the cosmos",
    captionTemplates: [
      "Một bước nhỏ của tôi, một bước tiến lớn của nhân loại.",
      "Chạm tới những vì sao.",
      "Khám phá những thế giới chưa từng được biết đến.",
      "Trái Đất thật nhỏ bé từ đây.",
      "Du hành giữa các thiên hà."
    ],
    hashtags: ["#astronaut", "#space", "#scifi", "#phihanhgia", "#vutru", "#khonggian", "#future", "#nasa", "#earth", "#cosmos"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/astronaut/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: đang đi bộ trên sao Hỏa.",
      "Hành động khác: sửa chữa bên ngoài trạm vũ trụ.",
      "Chi tiết khác: thêm một con tàu vũ trụ ở phía sau."
    ]
  },
  {
    id: "fairy-tale",
    name: "Cổ tích Thần tiên",
    hotScore: 86,
    style: "magical, ethereal, glowing, fantasy art",
    bgPrompt: "an enchanted forest at night with glowing mushrooms and fairy lights, or a magical castle in the clouds, or a serene lake with a unicorn.",
    overlays: ["magical sparkles", "glowing butterflies", "soft mist"],
    stickers: ["a flower crown", "fairy wings", "a magic wand"],
    colorLUT: "a vibrant and magical color palette with glowing blues, purples, and greens",
    poseGuide: "a graceful and gentle pose, interacting with magical creatures, sitting on a moon crescent, looking in awe",
    captionTemplates: [
      "Nơi những giấc mơ trở thành sự thật.",
      "Tin vào phép màu.",
      "Lạc vào xứ sở thần tiên.",
      "Hãy để tâm hồn bạn bay bổng.",
      "Vẻ đẹp của thế giới huyền ảo."
    ],
    hashtags: ["#fairytale", "#magic", "#fantasy", "#cotich", "#phepthuat", "#xusothantien", "#dreamy", "#enchanted", "#princess", "#unicorn"],
    // Fix: Added missing nsfwPolicy property to conform to the TrendPreset type.
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/fairytale/400/500",
    regenerationSuggestions: [
      "Trang phục khác: một bộ váy công chúa lộng lẫy.",
      "Bối cảnh khác: bên trong một tòa lâu đài pha lê.",
      "Tương tác với: một con rồng thân thiện."
    ]
  },
  {
    id: "20-11",
    name: "Ngày 20/11",
    hotScore: 85,
    style: "clean, elegant, bright and respectful",
    bgPrompt: "a clean classroom background with a chalkboard with '20/11' written beautifully and flowers on the teacher's desk",
    overlays: ["subtle light leaks", "soft focus effect"],
    stickers: ["a bouquet of fresh flowers", "a single red rose", "a small gift box"],
    colorLUT: "a clean, bright, and slightly warm color grading",
    poseGuide: "standing respectfully, holding flowers, with a grateful expression",
    captionTemplates: [
      "Tri ân thầy cô, những người lái đò thầm lặng.",
      "Chúc mừng Ngày Nhà giáo Việt Nam 20/11!",
      "Cảm ơn thầy cô đã chắp cánh cho những ước mơ.",
      "Một chữ cũng là thầy, nửa chữ cũng là thầy.",
      "Kính tặng thầy cô những lời chúc tốt đẹp nhất."
    ],
    hashtags: ["#20thang11", "#ngaynhagiaoVietNam", "#triAnThayCo", "#tonSuTrongDao", "#camOnThayCo", "#teacherday", "#hocsinh", "#kyniem", "#thayco", "#uocmo"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/2011/400/500",
    regenerationSuggestions: [
        "Bối cảnh khác: tại sân trường trong ngày lễ.",
        "Trang phục khác: tà áo dài trắng tinh khôi.",
        "Tư thế khác: đang tặng hoa cho thầy/cô giáo."
    ],
  },
  {
    id: "rockstar",
    name: "Rockstar sân khấu",
    hotScore: 84,
    style: "high-energy, dramatic lighting, rock and roll aesthetic, grainy film look",
    bgPrompt: "on a massive concert stage, with bright spotlights, a cheering crowd silhouette in the background, and smoke effects.",
    overlays: ["stage light flares", "smoke effects", "film grain"],
    stickers: ["an electric guitar", "a microphone stand", "a leather jacket"],
    colorLUT: "a high-contrast, gritty color grading with deep shadows and vibrant colored lights",
    poseGuide: "a passionate pose, singing into a microphone, playing an epic guitar solo, interacting with the crowd",
    captionTemplates: [
      "Đốt cháy sân khấu.",
      "Sống cho âm nhạc, chết cho đam mê.",
      "Đêm nay là của chúng ta.",
      "Năng lượng của rock 'n' roll.",
      "Linh hồn của một rocker."
    ],
    hashtags: ["#rockstar", "#music", "#concert", "#rocknroll", "#livemusic", "#onstage", "#guitar", "#band", "#passion", "#energy"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/rockstar/400/500",
    regenerationSuggestions: [
      "Nhạc cụ khác: đang ngồi sau một dàn trống.",
      "Bối cảnh khác: trong một phòng thu âm.",
      "Hành động khác: nhảy từ trên sân khấu xuống đám đông."
    ]
  },
  {
    id: "film-noir",
    name: "Thám tử Phim Noir",
    hotScore: 83,
    style: "black and white, high contrast, mysterious, 1940s film noir aesthetic",
    bgPrompt: "a rainy, dark city street at night with neon signs reflecting on the wet pavement, or a smoky, dimly lit detective office with shadows from window blinds.",
    overlays: ["rain streaks", "smoke", "shadow patterns from blinds"],
    stickers: ["a trench coat and fedora hat", "a magnifying glass", "a vintage revolver"],
    colorLUT: "a pure black and white with deep blacks and bright, harsh highlights",
    poseGuide: "a mysterious pose, partially hidden in shadows, looking thoughtfully from under a hat, lighting a cigarette",
    captionTemplates: [
      "Thành phố này ẩn giấu nhiều bí mật.",
      "Mỗi bóng tối đều có một câu chuyện.",
      "Trong màn đêm, sự thật sẽ được phơi bày.",
      "Một vụ án khác, một đêm không ngủ.",
      "Công lý có màu xám."
    ],
    hashtags: ["#filmnoir", "#detective", "#mystery", "#blackandwhite", "#1940s", "#vintage", "#retro", "#crime", "#secret", "#thamtu"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/noir/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: tại một hiện trường vụ án.",
      "Hành động khác: đang thẩm vấn một nhân chứng.",
      "Trang phục khác: một bộ vest cổ điển."
    ]
  },
  {
    id: "dream-wedding",
    name: "Đám cưới trong mơ",
    hotScore: 82,
    style: "elegant, romantic, bright, and joyful",
    bgPrompt: "a beautiful wedding venue. This could be an old church with stained glass windows, a beach at sunset with a flower arch, or a lush garden ceremony.",
    overlays: ["soft lens flare", "bokeh lights", "falling flower petals"],
    stickers: ["a beautiful wedding dress or tuxedo", "a wedding ring", "a bridal bouquet"],
    colorLUT: "a clean, bright, and warm color grading with soft tones",
    poseGuide: "a romantic couple pose, exchanging vows, the first dance, looking lovingly at each other",
    captionTemplates: [
      "Ngày hạnh phúc nhất đời.",
      "Và chúng tôi sống hạnh phúc mãi mãi về sau.",
      "Chương mới của cuộc đời.",
      "Chính thức là của nhau.",
      "Tình yêu là khởi đầu của tất cả."
    ],
    hashtags: ["#wedding", "#damcuoi", "#love", "#couple", "#bride", "#groom", "#hanhphuc", "#forever", "#dreamwedding", "#romantic"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/wedding/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: trong một lâu đài cổ tích.",
      "Hành động khác: đang cắt bánh cưới.",
      "Trang phục khác: áo dài cưới truyền thống."
    ]
  },
  {
    id: "gamer",
    name: "Gamer / E-sports",
    hotScore: 81,
    style: "futuristic, neon, intense, high-tech",
    bgPrompt: "a professional gaming setup with multiple monitors displaying game graphics, RGB neon lighting, and high-end peripherals. Or in a massive esports arena during a championship match.",
    overlays: ["holographic game elements", "screen glare", "neon light streaks"],
    stickers: ["a professional gaming headset", "an ergonomic gaming chair", "a championship trophy"],
    colorLUT: "a dark, high-contrast color palette with vibrant neon colors like blue, pink, and purple",
    poseGuide: "intensely focused on the screen, celebrating a victory with a fist pump, wearing a headset and communicating with the team",
    captionTemplates: [
      "Good game, well played.",
      "Tập trung. Chiến đấu. Chinh phục.",
      "Thế giới của tôi, luật của tôi.",
      "Đam mê là không có giới hạn.",
      "Nhà vô địch được tạo ra, không phải sinh ra."
    ],
    // Fix: Added missing quotes to '#proplayer' to correct a syntax error.
    hashtags: ["#gamer", "#esports", "#gaming", "#proplayer", "#streamer", "#setup", "#rgb", "#victory", "#champion", "#game"],
    nsfwPolicy: "strict",
    export: ["1080x1350", "9:16", "1:1"],
    previewImageUrl: "https://picsum.photos/seed/gamer/400/500",
    regenerationSuggestions: [
      "Bối cảnh khác: đang thi đấu trên sân khấu lớn.",
      "Trang phục khác: áo đấu của đội tuyển e-sports.",
      "Hành động khác: đang nâng cúp vô địch."
    ]
  }
];