import { SiteConfig, ThemeConfig, ThemePresetId } from "@/types/site";

export const THEME_PRESETS: Record<
  Exclude<ThemePresetId, "custom">,
  { labelVi: string; labelEn: string; theme: ThemeConfig }
> = {
  "eco-agri": {
    labelVi: "Xanh Rừng & Ngà Tự Nhiên",
    labelEn: "Botanical Forest & Ivory",
    theme: {
      presetId: "eco-agri",
      primaryColor: "#1F4334",
      accentColor: "#9E6E3F",
      backgroundColor: "#F8F7F3",
      cardColor: "#FFFFFF",
      textColor: "#1B2420",
    },
  },
  "dark-luxury": {
    labelVi: "Xcons Dark Obsidian & Gold",
    labelEn: "Obsidian Luxury",
    theme: {
      presetId: "dark-luxury",
      primaryColor: "#C9A15C",
      accentColor: "#D8B474",
      backgroundColor: "#0D100F",
      cardColor: "#161B19",
      textColor: "#F2F0EB",
    },
  },
  "ocean-logistics": {
    labelVi: "Maritime Navy & Slate",
    labelEn: "Maritime Logistics",
    theme: {
      presetId: "ocean-logistics",
      primaryColor: "#0C2340",
      accentColor: "#B3884D",
      backgroundColor: "#F4F6F8",
      cardColor: "#FFFFFF",
      textColor: "#121D2B",
    },
  },
};

export const CERTIFICATIONS = [
  {
    name: "GlobalG.A.P.",
    code: "GGN-4063061",
    imageUrl: "/images/certs/globalgap.svg",
    issuer: "GlobalG.A.P. c/o FoodPLUS GmbH (Germany)",
    scopeVi: "Vùng trồng Cà phê, Hồ tiêu, Trái cây nhiệt đới & Dừa nguyên liệu",
    scopeEn: "Coffee, Black Pepper, Tropical Fruits & Coconut Farm Zones",
    detailVi:
      "Đảm bảo 100% quy trình canh tác an toàn sinh học, quản lý đất – nước bền vững, truy xuất tọa độ GPS từng lô hàng và phúc lợi người lao động tại nông trại.",
    detailEn:
      "Guarantees 100% bio-safe farming practices, sustainable soil/water stewardship, GPS lot traceability, and farm worker welfare.",
    descVi: "Thực hành nông nghiệp tốt toàn cầu",
    descEn: "Good Agricultural Practice",
  },
  {
    name: "ISO 22000:2018",
    code: "FSMS-88412",
    imageUrl: "/images/certs/iso22000.svg",
    issuer: "SGS United Kingdom Ltd.",
    scopeVi: "Nhà máy chế biến, đóng gói nông sản & sản phẩm từ dừa",
    scopeEn: "Agricultural Processing, Coconut & Export Packing Facilities",
    detailVi:
      "Hệ thống quản lý an toàn thực phẩm chuẩn quốc tế kiểm soát toàn bộ chuỗi từ nguyên liệu đầu vào, phân loại quang học, tiệt trùng đến kho lạnh bảo quản.",
    detailEn:
      "International Food Safety Management System governing incoming raw material screening, optical sorting, sterilization, and cold-storage warehousing.",
    descVi: "Hệ thống quản lý an toàn thực phẩm",
    descEn: "Food Safety Management",
  },
  {
    name: "HACCP Certified",
    code: "VN-HC-2026",
    imageUrl: "/images/certs/haccp.svg",
    issuer: "Bureau Veritas Certification",
    scopeVi: "Phân tích mối nguy & kiểm soát điểm tới hạn tại dây chuyền",
    scopeEn: "Hazard Analysis & Critical Control Points across Packing Lines",
    detailVi:
      "Kiểm soát nghiêm ngặt độ ẩm, kim loại nặng, vi sinh vật (E.coli, Salmonella, Aflatoxin) trước khi đóng container xuất khẩu.",
    detailEn:
      "Strict critical-point monitoring for moisture, heavy metals, and microbiology (E.coli, Salmonella, Aflatoxin) prior to container stuffing.",
    descVi: "Kiểm soát mối nguy tới hạn",
    descEn: "Hazard Analysis Critical Control",
  },
  {
    name: "USDA Organic",
    code: "ORG-US-904",
    imageUrl: "/images/certs/usda-organic.svg",
    issuer: "Control Union Certifications",
    scopeVi: "Dầu dừa ép lạnh VCO, Quế hồi, Tiêu đen & Bột hữu cơ",
    scopeEn: "Cold-Pressed VCO, Cassia Spices, Black Pepper & Organic Powders",
    detailVi:
      "Chứng nhận sản phẩm hữu cơ 100% không thuốc trừ sâu tổng hợp, không biến đổi gen (Non-GMO), đủ điều kiện phân phối trực tiếp vào hệ thống siêu thị Hoa Kỳ.",
    detailEn:
      "Certified 100% synthetic-pesticide-free and Non-GMO organic production eligible for direct US retail distribution.",
    descVi: "Chứng nhận hữu cơ Hoa Kỳ",
    descEn: "United States Organic Standard",
  },
  {
    name: "EU Organic",
    code: "VN-BIO-149",
    imageUrl: "/images/certs/eu-organic.svg",
    issuer: "ECOCERT SA (France)",
    scopeVi: "Nông sản hữu cơ & Cà phê đạt chuẩn EUDR xuất khẩu Châu Âu",
    scopeEn: "Organic Commodities & EUDR-Compliant Coffee for European Union",
    detailVi:
      "Tuân thủ đầy đủ quy định hữu cơ Liên minh Châu Âu (EC 2018/848) kết hợp hồ sơ định vị vùng trồng không phá rừng EUDR.",
    detailEn:
      "Full compliance with European Union Organic Regulation (EU 2018/848) paired with deforestation-free EUDR polygon mapping.",
    descVi: "Tiêu chuẩn hữu cơ Châu Âu",
    descEn: "European Union Organic Leaf",
  },
  {
    name: "Fairtrade",
    code: "FLO-ID-3829",
    imageUrl: "/images/certs/fairtrade.svg",
    issuer: "FLOCERT GmbH",
    scopeVi: "Chuỗi thu mua trực tiếp Cà phê, Hạt điều & Gia vị từ hợp tác xã",
    scopeEn: "Direct Cooperative Sourcing of Coffee, Cashews & Fine Spices",
    detailVi:
      "Cam kết giá thu mua công bằng, tái đầu tư vào cộng đồng nông hộ vùng cao và minh bạch chuỗi cung ứng theo tiêu chuẩn ESG toàn cầu.",
    detailEn:
      "Committed to fair farmgate pricing, highland community reinvestment, and transparent ESG-aligned supply chains.",
    descVi: "Thương mại công bằng nông hộ",
    descEn: "Ethical Sourcing Standard",
  },
  {
    name: "FDA Registered",
    code: "FFR-192048",
    imageUrl: "/images/certs/fda.svg",
    issuer: "U.S. Food and Drug Administration",
    scopeVi: "Cơ sở thực phẩm, đồ đóng hộp, trái cây sấy & rong biển xuất Mỹ",
    scopeEn: "Food Facilities, Canned/Dried Fruits & Seaweed Export to US",
    detailVi:
      "Cơ sở sản xuất đã đăng ký mã số FDA hợp lệ, hỗ trợ khai báo Prior Notice nhanh chóng giúp lô hàng thông quan thuận lợi tại các cảng Mỹ.",
    detailEn:
      "Active US FDA Food Facility Registration with rapid Prior Notice filing for smooth US customs clearance.",
    descVi: "Đăng ký cơ sở xuất khẩu Mỹ",
    descEn: "US Food Facility Registration",
  },
  {
    name: "Halal Certified",
    code: "HCA-VN-771",
    imageUrl: "/images/certs/halal.svg",
    issuer: "Halal Certification Agency Vietnam (HCA)",
    scopeVi: "Sản phẩm dừa, gia vị, trái cây sấy, gạo & rong biển",
    scopeEn: "Coconut Products, Spices, Dried Fruits, Rice & Seaweed",
    detailVi:
      "Đáp ứng hoàn toàn tiêu chuẩn Halal quốc tế (GSO/JAKIM/MUI) cho các nhà nhập khẩu tại UAE, Ả Rập Xê Út, Malaysia và Indonesia.",
    detailEn:
      "Meets international Halal standards (GSO/JAKIM/MUI) for importers across UAE, Saudi Arabia, Malaysia, and Indonesia.",
    descVi: "Tiêu chuẩn xuất khẩu Trung Đông",
    descEn: "GCC & MENA Compliant",
  },
];

export const MARKET_NEWS = [
  {
    id: "news-1",
    date: "28.11.2026",
    readTime: "4 min read",
    tagVi: "Benzoin & Thảo mộc",
    tagEn: "Benzoin & Botanicals",
    titleVi: "Nhu cầu Nhựa Cánh Kiến Trắng (Siam Benzoin) & Thảo mộc Việt Nam tăng mạnh tại Châu Âu",
    titleEn: "European Demand for Vietnamese Siam Benzoin Resin & Dried Herbs Surges",
    summaryVi:
      "Các nhà điều chế hương liệu và dược mỹ phẩm tại Pháp, Đức, Thụy Sĩ đang tăng cường thu mua trực tiếp nhựa Siam Benzoin phân loại Grade 1–4 kèm hồ sơ COA/MSDS minh bạch.",
    summaryEn:
      "Fragrance houses and botanical extractors in France, Germany, and Switzerland are accelerating direct sourcing of graded Vietnamese Siam Benzoin resin with verified COA/MSDS.",
    bodyVi: [
      "Trong mùa khai thác năm nay tại Tây Bắc và Thanh Hóa, dòng nhựa cánh kiến trắng (Styrax tonkinensis) được phân loại thủ công chuẩn Grade 1–4 ghi nhận nhu cầu ổn định từ các hãng nước hoa và hương liệu tự nhiên Châu Âu.",
      "SI IMPORT & EXPORT COMPANY LIMITED kiểm soát chặt quy trình làm sạch vỏ cây (< 1.5% tạp chất), đóng gói chống vón cục và cung cấp đầy đủ chứng từ COA, MSDS cùng vận tải hàng không/đường biển linh hoạt.",
      "Song song đó, nhóm Thảo mộc sấy lạnh (sả cắt, gừng lát, nghệ, lá dứa) và Bột vỏ bời lời (Joss Powder) tiếp tục duy trì đơn hàng định kỳ quanh năm."
    ],
    bodyEn: [
      "Across Northwest Vietnam and Thanh Hoa, hand-sorted Siam Benzoin resin (Styrax tonkinensis) Grades 1–4 is seeing strong procurement momentum from European natural fragrance and pharmaceutical buyers.",
      "SI IMPORT & EXPORT COMPANY LIMITED maintains strict bark/impurity screening (< 1.5%), anti-clumping export packing, and full COA/MSDS documentation for both air and sea shipments.",
      "Alongside Benzoin, our low-temperature dried botanical herbs and high-viscosity Joss binder powder continue steady year-round contract allocations."
    ],
    imageUrl: "/images/news-benzoin.jpg",
  },
  {
    id: "news-2",
    date: "19.11.2026",
    readTime: "3 min read",
    tagVi: "Trái cây IQF & Sấy",
    tagEn: "IQF & Dried Produce",
    titleVi: "Trái cây & Rau củ Cấp đông IQF và Sấy không đường dẫn đầu đơn hàng container lạnh Q4",
    titleEn: "IQF Frozen & No-Sugar Dried Tropical Fruits Lead Q4 Reefer Container Orders",
    summaryVi:
      "Chuỗi F&B và siêu thị tại Mỹ, Nhật Bản, Hàn Quốc đẩy mạnh nhập khẩu xoài, chanh dây, thanh long cấp đông IQF và rau củ sấy giòn chân không OEM.",
    summaryEn:
      "F&B chains and supermarkets in the US, Japan, and South Korea are expanding allocations for IQF mango, passion fruit, dragon fruit, and vacuum-fried vegetable chips.",
    bodyVi: [
      "Công nghệ cấp đông nhanh siêu tốc IQF ở -40°C ngay sau thu hoạch giúp trái cây và rau củ Việt Nam giữ trọn độ ngọt Brix, màu sắc tự nhiên và cấu trúc thịt quả suốt 24 tháng bảo quản lạnh.",
      "SI IMPORT & EXPORT hỗ trợ ghép đa dạng SKU (xoài hạt lựu, chanh dây viên, thanh long đỏ, khoai lang tím, đậu bắp) trong cùng container lạnh 20ft/40ft Reefer, đáp ứng chuẩn BRC, HACCP & FDA.",
      "Đối với nhóm Trái cây & Rau củ sấy khô, dịch vụ gia công Private Label / OEM túi bán lẻ 100g–500g không đường đang tăng trưởng hơn 35%."
    ],
    bodyEn: [
      "Rapid -40°C IQF freezing within hours of harvest locks in natural Brix sweetness, vibrant pigment, and crisp cell structure across a 24-month cold-chain shelf life.",
      "SI IMPORT & EXPORT offers flexible multi-SKU consolidation inside 20ft/40ft Reefer containers under BRC, HACCP, and US FDA compliance.",
      "In parallel, our Dried Fruit & Vegetable line is experiencing 35%+ growth in no-added-sugar OEM retail pouches and vacuum-fried crispy chips."
    ],
    imageUrl: "/images/prod-frozen-fruit.jpg",
  },
  {
    id: "news-3",
    date: "05.11.2026",
    readTime: "3 min read",
    tagVi: "Sacha Inchi & Eco",
    tagEn: "Sacha Inchi & Green Trade",
    titleVi: "Siêu hạt Sacha Inchi, Sản phẩm Dừa & Mây đan Rattan mở rộng thị phần bán lẻ xanh",
    titleEn: "Sacha Inchi Superfood, Coconut Derivatives & Handwoven Rattan Expand Green Retail Share",
    summaryVi:
      "Xu hướng dinh dưỡng thuần thực vật (Omega 3-6-9) và nội thất bền vững tạo đà tăng trưởng mạnh cho Sacha Inchi, dầu dừa VCO, bát gáo dừa và mây đan Việt Nam.",
    summaryEn:
      "Plant-based Omega 3-6-9 nutrition and sustainable homeware trends are driving strong global demand for Vietnamese Sacha Inchi, VCO, eco tableware, and artisan rattan.",
    bodyVi: [
      "Hạt Sacha Inchi rang nguyên vị, dầu ép lạnh giàu Omega-3 thực vật (ALA >= 45%) và bột đạm thực vật 60% Protein từ vùng cao nguyên Việt Nam đang trở thành nguồn nguyên liệu ưa chuộng của ngành thực phẩm bổ sung tại EU & Bắc Mỹ.",
      "Cùng với chuỗi giá trị Dừa Bến Tre (Cơm dừa High Fat, Dầu dừa VCO, Bát gáo dừa) và làng nghề Mây đan Rattan, đối tác có thể kết hợp đơn hàng xanh trọn gói từ thực phẩm đến gia dụng thân thiện môi trường.",
      "Mọi lô hàng đều đi kèm kiểm nghiệm độc lập, hun trùng chuẩn quốc tế và hỗ trợ thiết kế bao bì theo thương hiệu riêng."
    ],
    bodyEn: [
      "Highland-grown Vietnamese Sacha Inchi roasted kernels, cold-pressed Omega-3 oil (>= 45% ALA), and 60% plant protein powder are rapidly gaining share among EU and North American nutraceutical brands.",
      "Paired with Ben Tre coconut derivatives and kiln-dried Vietnamese rattan homeware, importers can consolidate sustainable food and eco-lifestyle lines under one export partner.",
      "Every shipment includes independent lab testing, phytosanitary/fumigation certification, and turnkey OEM packaging support."
    ],
    imageUrl: "/images/prod-sacha-inchi.jpg",
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  theme: THEME_PRESETS["eco-agri"].theme,
  brand: {
    mode: "company",
    name: "SI IMPORT & EXPORT COMPANY LIMITED",
    shortName: "SI IMPORT & EXPORT",
    taglineVi: "Xuất Nhập Khẩu Nông Sản, Dừa, Thủ Công Mỹ Nghệ & Chuỗi Cung Ứng Toàn Cầu",
    taglineEn: "Global Vietnamese Agricultural, Coconut, Eco-Handicraft & B2B Export",
    logoUrl: "/images/logo-si.png",
    heroHeadlineVi: "Nông sản & Nguyên liệu Tự nhiên Việt Nam Chuẩn Thương mại Toàn cầu",
    heroHeadlineEn: "Vietnamese Natural & Agricultural Exports, Built for Global Trade",
    heroSubtitleVi:
      "SI IMPORT & EXPORT COMPANY LIMITED kết nối trực tiếp vùng nguyên liệu và nhà máy đạt chuẩn quốc tế đến đối tác toàn cầu — cam kết chất lượng đồng nhất, gia công OEM linh hoạt và vận tải xuất khẩu đúng hẹn.",
    heroSubtitleEn:
      "SI IMPORT & EXPORT COMPANY LIMITED connects Vietnam's finest farms, artisan workshops, and certified processors directly to international importers — delivering consistent export grades, turnkey OEM packaging, and reliable worldwide logistics.",
    heroImageUrl: "/images/hero-agri.jpg",
    contactEmail: "manager@si-impexp.com",
    contactPhone: "+84 379 111 224",
    contactAddressVi: "41 Linh Trung, Phường Linh Xuân, TP. Hồ Chí Minh, Việt Nam",
    contactAddressEn: "41 Linh Trung, Linh Xuan Ward, Ho Chi Minh City, Vietnam",
    contactPerson: "Global Export Sales Desk — SI Import & Export",
    whatsappOrZalo: "+84379111224",
    taxOrLicense: "Enterprise Code / MST: 0318492011",
    socials: {
      whatsapp: "https://wa.me/84379111224",
      zalo: "https://zalo.me/84379111224",
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      tiktok: "https://tiktok.com",
    },
  },
  about: {
    eyebrowVi: "Về Chúng Tôi",
    eyebrowEn: "About Us",
    titleVi: "SI IMPORT & EXPORT COMPANY LIMITED — Đối tác Cung ứng Nông sản Chiến lược",
    titleEn: "SI IMPORT & EXPORT COMPANY LIMITED — Your Strategic Agricultural Supply Partner",
    bodyVi:
      "Với mạng lưới nhà máy và vùng nguyên liệu trải dài từ Bến Tre, Tây Nguyên, Bình Phước, Yên Bái đến Đồng bằng Sông Cửu Long, SI IMPORT & EXPORT kiểm soát chặt chẽ từng công đoạn từ thu hoạch, chế biến sâu đến vận tải container quốc tế. Chúng tôi mang đến sự an tâm tuyệt đối về chất lượng đồng nhất, hồ sơ chứng từ chuẩn xác và tiến độ giao hàng đúng cam kết.",
    bodyEn:
      "Partnering directly with factories and certified farming zones across Ben Tre, Central Highlands, Binh Phuoc, Yen Bai, and the Mekong Delta, SI IMPORT & EXPORT oversees every milestone from harvest and processing to ocean freight — delivering consistent export grades and airtight compliance documentation.",
    missionVi:
      "Nâng tầm giá trị nông sản & sản phẩm tự nhiên Việt Nam trên bản đồ thương mại toàn cầu bằng kỷ luật chất lượng, truy xuất minh bạch và dịch vụ xuất nhập khẩu tận tâm.",
    missionEn:
      "Elevating Vietnamese agricultural and natural products on the global trade map through uncompromising quality discipline, transparent traceability, and dedicated B2B logistics.",
    imageUrl: "/images/prod-sacha-inchi.jpg",
    secondaryImage1: "/images/prod-coconut.jpg",
    secondaryImage2: "/images/prod-benzoin.jpg",
    stats: [
      { id: "s1", value: 38, suffix: "+", labelVi: "Quốc gia & Thị trường", labelEn: "Export Markets" },
      { id: "s2", value: 14500, suffix: "+", labelVi: "Tấn Hàng Hóa / Năm", labelEn: "Metric Tons / Year" },
      { id: "s3", value: 11, suffix: "", labelVi: "Bộ Sưu Tập Chủ Lực", labelEn: "Export Collections" },
      { id: "s4", value: 99.4, suffix: "%", decimals: 1, labelVi: "Tỷ lệ Giao Đúng Hạn", labelEn: "On-Time Vessel Rate" },
    ],
  },
  sections: {
    featured: true,
    about: true,
    collections: true,
    logistics: true,
    certifications: true,
    news: true,
  },
  logisticsImages: [
    "/images/logistics-sourcing.jpg",
    "/images/logistics-qc.jpg",
    "/images/logistics-packaging.jpg",
    "/images/logistics-container.jpg",
    "/images/logistics-delivery.jpg",
  ],
  newsImages: [
    "/images/news-benzoin.jpg",
    "/images/prod-frozen-fruit.jpg",
    "/images/prod-sacha-inchi.jpg",
  ],
  collections: [
    {
      id: "col-sacha-inchi",
      nameVi: "Hạt & Dầu Sacha Inchi",
      nameEn: "Sacha Inchi",
      descriptionVi:
        "Hạt Sacha Inchi tách vỏ nguyên hạt, dầu Sacha Inchi ép lạnh giàu Omega 3-6-9 và bột đạm thực vật Sacha Inchi xuất khẩu.",
      descriptionEn:
        "Direct-factory Vietnamese Sacha Inchi Nuts, cold-pressed Extra Virgin Sacha Inchi Oil (Omega 3-6-9), and vegan Sacha Inchi Protein Powder.",
      imageUrl: "/images/sacha-nuts-1.jpg",
    },
    {
      id: "col-coconut",
      nameVi: "Sản Phẩm Từ Dừa",
      nameEn: "Coconut Products",
      descriptionVi:
        "Cơm dừa nạo sấy High Fat, dầu dừa nguyên chất ép lạnh VCO, mụn dừa ép khối Low-EC và nguyên liệu dừa Bến Tre.",
      descriptionEn:
        "High-fat desiccated coconut, cold-pressed virgin coconut oil (VCO), washed low-EC coco peat blocks & Ben Tre derivatives.",
      imageUrl: "/images/prod-coconut.jpg",
    },
    {
      id: "col-eco-friendly",
      nameVi: "Sản Phẩm Thân Thiện Môi Trường",
      nameEn: "Eco-Friendly",
      descriptionVi:
        "Bát gáo dừa đánh bóng tự nhiên, bộ muỗng nĩa gỗ dừa, đĩa mo cau và bao bì phân hủy sinh học chuẩn xuất khẩu.",
      descriptionEn:
        "Natural polished coconut shell bowls, wooden tableware, palm leaf plates & biodegradable eco-friendly consumer goods.",
      imageUrl: "/images/prod-eco-friendly.jpg",
    },
    {
      id: "col-fruits-vegetables",
      nameVi: "Trái Cây & Rau Củ",
      nameEn: "Fruits - Vegetables",
      descriptionVi:
        "Trái cây nhiệt đới tươi tuyển chọn (Thanh long, Chanh không hạt, Xoài, Chanh dây) và trái cây đóng hộp chuẩn GlobalG.A.P. & FDA.",
      descriptionEn:
        "Selected Vietnamese tropical fresh fruits (Dragon Fruit, Seedless Lime, Mango, Passion Fruit) & HACCP/FDA canned produce.",
      imageUrl: "/images/prod-fresh-fruits.jpg",
    },
    {
      id: "col-herbs",
      nameVi: "Thảo Mộc",
      nameEn: "Herbs",
      descriptionVi:
        "Thảo mộc sấy khô tự nhiên, sả cắt khúc, gừng lát, nghệ vàng, lá dứa và nguyên liệu trà thảo dược xuất khẩu.",
      descriptionEn:
        "Sun-dried Vietnamese botanical herbs — cut lemongrass, sliced ginger, turmeric, pandan leaves & herbal infusion raw materials.",
      imageUrl: "/images/prod-herbs.jpg",
    },
    {
      id: "col-incense-raw",
      nameVi: "Nguyên Liệu Nhang Trầm",
      nameEn: "Incense - Raw Material",
      descriptionVi:
        "Bột vỏ bời lời kết dính (Joss Powder), bột gỗ quế, bột trầm hương, tăm nhang và nguyên liệu sản xuất nhang sạch tự nhiên.",
      descriptionEn:
        "Natural Litsea glutinosa (Joss) binder powder, cinnamon wood powder, agarwood dust & clean raw materials for incense makers.",
      imageUrl: "/images/prod-incense-raw.jpg",
    },
    {
      id: "col-rattan",
      nameVi: "Mây Đan & Rattan",
      nameEn: "Rattan",
      descriptionVi:
        "Giỏ mây đan tay, khay trang trí, chậu cây và nội thất mây tự nhiên sấy lò chống mốc chuẩn Scandinavian & Japandi.",
      descriptionEn:
        "Artisan handwoven natural rattan baskets, serving trays, planters & kiln-dried anti-mold home decor for international importers.",
      imageUrl: "/images/prod-rattan.jpg",
    },
    {
      id: "col-seaweed",
      nameVi: "Sản Phẩm Rong Biển",
      nameEn: "Seaweed Products",
      descriptionVi:
        "Rong nho tách nước Khánh Hòa (Umibudo), rong sụn khô (Cottonii), rong mơ (Sargassum) và bột rong biển thực phẩm & công nghiệp.",
      descriptionEn:
        "Dehydrated Nha Trang sea grapes (Umibudo), sun-dried Cottonii & Sargassum seaweed & food/industrial seaweed powder.",
      imageUrl: "/images/prod-sea-grapes.jpg",
    },
    {
      id: "col-benzoin",
      nameVi: "Nhựa Cánh Kiến Trắng (Benzoin)",
      nameEn: "Benzoin",
      descriptionVi:
        "Nhựa cánh kiến trắng (Siam Benzoin Resin — Styrax tonkinensis) phân loại nguyên hạt/giọt tuyển chọn cho nước hoa, hương liệu & dược phẩm.",
      descriptionEn:
        "Premium Vietnamese Siam Benzoin resin tears (Styrax tonkinensis) graded for fine perfumery, natural fragrances & pharmaceuticals.",
      imageUrl: "/images/prod-benzoin.jpg",
    },
    {
      id: "col-frozen-fruit-veg",
      nameVi: "Trái Cây & Rau Củ Đông Lạnh",
      nameEn: "Frozen Fruit + Vegetable",
      descriptionVi:
        "Trái cây nhiệt đới & rau củ cấp đông nhanh IQF (Xoài, Chanh dây, Thanh long, Khoai lang tím, Bắp ngọt, Đậu bắp) giữ trọn dưỡng chất.",
      descriptionEn:
        "IQF quick-frozen tropical fruits and vegetables (Mango, Passion Fruit, Dragon Fruit, Sweet Potato, Corn, Okra) preserving peak harvest flavor.",
      imageUrl: "/images/prod-frozen-fruit.jpg",
    },
    {
      id: "col-dried-fruit-veg",
      nameVi: "Trái Cây & Rau Củ Sấy Khô",
      nameEn: "Dried Fruit + Vegetable",
      descriptionVi:
        "Xoài sấy dẻo, thanh long sấy, mít sấy giòn và rau củ sấy chân không không đường, hỗ trợ gia công OEM & Bulk xuất khẩu.",
      descriptionEn:
        "Soft-dried mango, dragon fruit, vacuum-fried jackfruit & crispy vegetable chips with no added sugar — bulk & OEM private label.",
      imageUrl: "/images/prod-dried-veg.jpg",
    },
  ],
  products: [
    // 1. COCONUT PRODUCTS
    {
      id: "prod-desiccated-coconut",
      name: "Cơm Dừa Nạo Sấy Xuất Khẩu (High Fat — Fine / Medium)",
      nameEn: "Desiccated Coconut High Fat (Fine / Medium Grade)",
      collectionId: "col-coconut",
      origin: "Ben Tre, Vietnam",
      packagingSpec: "25kg / 50kg 4-Ply Kraft Bag with PE Liner",
      moq: "12.5 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cat Lai — Weekly Export Quote",
      imageUrl: "/images/prod-coconut.jpg",
      description:
        "Cơm dừa nạo sấy trắng tự nhiên từ thủ phủ dừa Bến Tre, hàm lượng chất béo >= 63%, không chất tẩy trắng, hương thơm béo ngậy chuẩn bánh kẹo công nghiệp EU & Trung Đông.",
      descriptionEn:
        "Naturally white Ben Tre desiccated coconut with >= 63% fat content, sulfite-free options available, ideal for European and MENA confectionery & bakery manufacturers.",
      featured: true,
      specs: {
        moisture: "Max 3.0%",
        shelfLife: "12 months",
        hsCode: "0801.11",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-virgin-coconut-oil",
      name: "Dầu Dừa Nguyên Chất Ép Lạnh (Virgin Coconut Oil - VCO)",
      nameEn: "Cold-Pressed Virgin Coconut Oil (Organic VCO)",
      collectionId: "col-coconut",
      origin: "Ben Tre, Vietnam",
      packagingSpec: "190kg Drum / 21 MT Flexibag / OEM Glass Jars",
      moq: "5 MT or 1 x 20ft FCL",
      priceLabel: "FOB / CIF — OEM Support",
      imageUrl: "/images/prod-vco-oil.jpg",
      description:
        "Dầu dừa nguyên chất ép lạnh ly tâm từ cơm dừa tươi trong 24h, trong suốt tự nhiên, hàm lượng Axit Lauric >= 48%, đạt chuẩn USDA Organic & EU Organic.",
      descriptionEn:
        "Centrifuge cold-pressed Virgin Coconut Oil extracted from fresh coconut meat, crystal clear with >= 48% Lauric Acid, USDA & EU Organic certified.",
      featured: false,
      specs: {
        moisture: "Max 0.1%",
        shelfLife: "24 months",
        hsCode: "1513.11",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 2. ECO-FRIENDLY
    {
      id: "prod-coconut-bowls",
      name: "Bát Gáo Dừa & Bộ Muỗng Nĩa Gỗ Dừa Thủ Công",
      nameEn: "Handcrafted Polished Coconut Shell Bowls & Spoons",
      collectionId: "col-eco-friendly",
      origin: "Ben Tre, Vietnam",
      packagingSpec: "100 pcs/Carton (Protective Wrap / OEM Gift Box)",
      moq: "1,000 Sets (Custom Laser Logo)",
      priceLabel: "FOB Cat Lai — Factory Direct",
      imageUrl: "/images/prod-eco-friendly.jpg",
      description:
        "Bát gáo dừa 100% tự nhiên đánh bóng bằng dầu dừa nguyên chất, an toàn thực phẩm (LFGB/FDA), nhận khắc laser logo thương hiệu cho chuỗi nhà hàng xanh & bán lẻ Amazon/Etsy.",
      descriptionEn:
        "100% natural reclaimed coconut shell bowls polished with virgin coconut oil, LFGB/FDA food-safe, custom laser logo engraving for eco-brands and retailers.",
      featured: true,
      specs: {
        moisture: "Dry Polished",
        shelfLife: "Reusable / Eco",
        hsCode: "4419.90",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-eco-cutlery",
      name: "Đĩa Mo Cau, Dụng Cụ Gỗ Tự Nhiên & Bao Bì Phân Hủy Sinh Học",
      nameEn: "Palm Leaf Plates, Natural Wood Cutlery & Biodegradable Packaging",
      collectionId: "col-eco-friendly",
      origin: "Dong Nai & Ben Tre, Vietnam",
      packagingSpec: "OEM Kraft Pouches / 2,000 Sets per Export Carton",
      moq: "5,000 Sets (OEM / Private Label)",
      priceLabel: "FOB Cat Lai — OEM Quote",
      imageUrl: "/images/prod-handicraft.jpg",
      description:
        "Bộ đĩa mo cau ép nhiệt, dao muỗng nĩa gỗ tự nhiên và bao bì thân thiện môi trường không hóa chất tẩy trắng, đạt chứng nhận tiếp xúc thực phẩm EU/FDA cho chuỗi F&B và khách sạn xanh.",
      descriptionEn:
        "Heat-pressed palm leaf plates, biodegradable natural wood cutlery, and eco-friendly foodservice items certified EU/FDA food-contact safe for sustainable hospitality.",
      featured: false,
      specs: {
        moisture: "Max 10%",
        shelfLife: "24 months",
        hsCode: "4419.19",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 3. FRUITS - VEGETABLES
    {
      id: "prod-fresh-dragon-fruit",
      name: "Thanh Long Ruột Đỏ, Chanh Không Hạt & Xoài Tươi Xuất Khẩu",
      nameEn: "Fresh Export Red Dragon Fruit, Seedless Lime & Golden Mango",
      collectionId: "col-fruits-vegetables",
      origin: "Binh Thuan & Long An, Vietnam",
      packagingSpec: "4.5kg / 9kg Export Cartons — Reefer Container",
      moq: "1 x 20ft / 40ft Reefer (or Air Cargo)",
      priceLabel: "FOB / Air CIF — Seasonal Quote",
      imageUrl: "/images/prod-fresh-fruits.jpg",
      description:
        "Trái cây tươi tuyển chọn trực tiếp từ vùng trồng đạt chuẩn GlobalG.A.P., xử lý chiếu xạ/hơi nước nóng theo quy định kiểm dịch thực vật của EU, Mỹ, Nhật & Úc.",
      descriptionEn:
        "GlobalG.A.P.-certified fresh red dragon fruit, seedless lime, and golden mango — vapor heat or irradiation treated to meet EU, US, Japan & Australia phytosanitary protocols.",
      featured: false,
      specs: {
        moisture: "Fresh Cold-Chain",
        shelfLife: "21–30 days (Reefer)",
        hsCode: "0810.90",
        portOfLoading: "Cat Lai / Tan Son Nhat Air",
      },
    },
    {
      id: "prod-canned-fruits",
      name: "Nhãn, Vải & Đào Ngâm Đóng Hộp Xuất Khẩu (In Light Syrup)",
      nameEn: "Canned Longan, Lychee & Peach in Light Syrup",
      collectionId: "col-fruits-vegetables",
      origin: "Mekong Delta, Vietnam",
      packagingSpec: "565g (20oz) / 3kg (A10) Tin Cans — 24 Cans/Carton",
      moq: "1 x 20ft FCL (~1,800 Cartons)",
      priceLabel: "FOB Cat Lai — Private Label Ready",
      imageUrl: "/images/prod-fresh-fruits.jpg",
      description:
        "Trái cây nhiệt đới tuyển chọn đóng hộp trong nước đường thanh nhẹ (Brix 14–16%), giữ độ giòn tự nhiên, dây chuyền tiệt trùng đạt chuẩn HACCP & FDA.",
      descriptionEn:
        "Selected tropical longan, lychee, and yellow peach packed in light syrup (14–16% Brix), crisp texture, processed on HACCP & FDA-registered canning lines.",
      featured: false,
      specs: {
        moisture: "Brix 14–16%",
        shelfLife: "24 months",
        hsCode: "2008.99",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 4. HERBS
    {
      id: "prod-dried-lemongrass-herbs",
      name: "Sả Cắt Khúc, Gừng Lát & Nghệ Vàng Sấy Khô Xuất Khẩu",
      nameEn: "Dried Cut Lemongrass, Sliced Ginger & Turmeric Herbs",
      collectionId: "col-herbs",
      origin: "Lam Dong & Central Highlands, Vietnam",
      packagingSpec: "15kg–25kg PP/PE Bags or PE-Lined Export Cartons",
      moq: "2 MT (LCL / 20ft FCL)",
      priceLabel: "FOB Cat Lai — Custom Cut Quote",
      imageUrl: "/images/prod-herbs.jpg",
      description:
        "Thảo mộc tự nhiên sấy nhiệt độ thấp giữ trọn hương tinh dầu (sả cắt 3–5mm/1–2cm, gừng lát, nghệ lát, lá dứa), kiểm soát dư lượng thuốc bảo vệ thực vật theo chuẩn EU MRL.",
      descriptionEn:
        "Low-temperature dried botanical herbs (cut lemongrass, ginger slices, turmeric slices, pandan leaves) retaining full essential oil aroma and EU MRL compliance.",
      featured: false,
      specs: {
        moisture: "Max 10.0%",
        shelfLife: "24 months",
        hsCode: "1211.90",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-botanical-tea-herbs",
      name: "Lá Dứa Sấy Khô, Hoa Đậu Biếc & Thảo Dược Trà Túi Lọc",
      nameEn: "Dried Pandan Leaf, Butterfly Pea & Tea-Cut Botanical Herbs",
      collectionId: "col-herbs",
      origin: "Mekong Delta & Lam Dong, Vietnam",
      packagingSpec: "10kg Cartons / Moisture-Barrier PE — Tea-Bag Cut (TBC)",
      moq: "1 MT (Air / Sea LCL)",
      priceLabel: "FOB Cat Lai — Free Sample Ready",
      imageUrl: "/images/prod-herbs.jpg",
      description:
        "Nguyên liệu thảo mộc xanh sạch phơi/sấy lạnh giữ màu tự nhiên, cắt cỡ Tea-Bag Cut (1–3mm) hoặc nguyên lá/hoa chuyên cung cấp cho các nhà máy trà thảo dược tại EU, Mỹ & Nhật Bản.",
      descriptionEn:
        "Clean cold-dried botanical leaves and flowers available whole or Tea-Bag Cut (1–3mm), preserving natural pigment and aroma for international herbal tea blenders.",
      featured: false,
      specs: {
        moisture: "Max 9.5%",
        shelfLife: "24 months",
        hsCode: "1211.90",
        portOfLoading: "Cat Lai / Tan Son Nhat Air",
      },
    },

    // 5. INCENSE - RAW MATERIAL
    {
      id: "prod-joss-powder",
      name: "Bột Vỏ Bời Lời Kết Dính (Joss / Litsea Glutinosa Powder)",
      nameEn: "High-Viscosity Litsea Glutinosa (Joss) Incense Binder Powder",
      collectionId: "col-incense-raw",
      origin: "Gia Lai & Quang Nam, Vietnam",
      packagingSpec: "25kg / 50kg PE-Lined PP Bags (80–100 Mesh)",
      moq: "10 MT (LCL / 20ft FCL)",
      priceLabel: "FOB Cat Lai / Da Nang — Viscosity Quote",
      imageUrl: "/images/prod-incense-raw.jpg",
      description:
        "Bột vỏ cây bời lời đỏ nguyên chất 100%, độ kết dính cao (Viscosity 1,500–3,000 cps), nghiền mịn 80–100 mesh, chuyên làm chất kết dính tự nhiên sản xuất nhang xuất khẩu Ấn Độ, Đài Loan, Nhật Bản.",
      descriptionEn:
        "100% pure red Litsea glutinosa bark powder (Joss powder), high natural viscosity (1,500–3,000 cps), finely milled 80–100 mesh for premium incense manufacturing.",
      featured: false,
      specs: {
        moisture: "Max 12.0%",
        shelfLife: "24 months",
        hsCode: "1404.90",
        portOfLoading: "Cat Lai / Da Nang Port",
      },
    },
    {
      id: "prod-incense-wood-powder",
      name: "Bột Gỗ Quế & Bột Trầm Hương Nguyên Liệu Làm Nhang",
      nameEn: "Cinnamon Wood Powder & Agarwood Incense Raw Material",
      collectionId: "col-incense-raw",
      origin: "Quang Nam & Yen Bai, Vietnam",
      packagingSpec: "25kg PP/PE Bags — 80–120 Mesh Fine Grind",
      moq: "5 MT (LCL / 20ft FCL)",
      priceLabel: "FOB Hai Phong / Cat Lai — Request Quote",
      imageUrl: "/images/prod-incense-raw.jpg",
      description:
        "Nguyên liệu bột gỗ quế thơm tự nhiên và bột trầm hương nguyên chất không tẩm hóa chất, cháy đều, ít khói, đáp ứng tiêu chuẩn sản xuất nhang sạch và nụ trầm xuất khẩu.",
      descriptionEn:
        "Pure aromatic cinnamon wood powder and natural agarwood dust with zero synthetic additives, clean steady burn for artisanal incense sticks and cones.",
      featured: false,
      specs: {
        moisture: "Max 11.5%",
        shelfLife: "24 months",
        hsCode: "1211.90",
        portOfLoading: "Hai Phong / Cat Lai",
      },
    },

    // 6. RATTAN
    {
      id: "prod-rattan-baskets",
      name: "Giỏ Mây Đan Tay & Khay Rattan Trang Trí Nội Thất",
      nameEn: "Handwoven Natural Rattan Baskets & Serving Trays",
      collectionId: "col-rattan",
      origin: "Hanoi & Binh Duong, Vietnam",
      packagingSpec: "Nested Set of 3 / 5-Ply Export Master Carton",
      moq: "500 Sets / Consolidated LCL",
      priceLabel: "FOB Hai Phong / Cat Lai",
      imageUrl: "/images/prod-rattan.jpg",
      description:
        "Bộ giỏ đựng đồ, khay trà và chậu cây đan tay từ mây rừng tự nhiên xử lý sấy lò chống mốc, thiết kế tối giản chuẩn Scandinavian & Japandi cho các chuỗi nội thất EU/Mỹ.",
      descriptionEn:
        "Artisan handwoven natural rattan storage baskets and serving trays, kiln-dried anti-mold finish, tailored for Scandinavian & minimalist home decor importers.",
      featured: false,
      specs: {
        moisture: "Max 12%",
        shelfLife: "36 months",
        hsCode: "4602.12",
        portOfLoading: "Hai Phong / Cat Lai",
      },
    },
    {
      id: "prod-rattan-planters",
      name: "Chậu Cây Mây Đan & Đèn Lồng Rattan Xuất Khẩu (OEM Design)",
      nameEn: "Handwoven Rattan Planters & Architectural Lampshades",
      collectionId: "col-rattan",
      origin: "Phu Vinh (Hanoi) & Binh Duong, Vietnam",
      packagingSpec: "5-Ply Moisture-Safe Cartons — Custom OEM Designs",
      moq: "300 pcs / SKU",
      priceLabel: "FOB Hai Phong / Cat Lai — Nhận OEM",
      imageUrl: "/images/prod-rattan.jpg",
      description:
        "Chậu cây mây đan có lót chống thấm và chao đèn mây thủ công tinh xảo từ làng nghề truyền thống Việt Nam, kiểm soát độ ẩm và hun trùng đầy đủ trước khi đóng container.",
      descriptionEn:
        "Handwoven rattan planters with waterproof liners and artisanal pendant lampshades crafted in Vietnam, kiln-dried and fumigation-certified for global homeware brands.",
      featured: false,
      specs: {
        moisture: "Max 12%",
        shelfLife: "36 months",
        hsCode: "4602.12",
        portOfLoading: "Hai Phong / Cat Lai",
      },
    },

    // 7. SEAWEED PRODUCTS
    {
      id: "prod-sea-grapes",
      name: "Rong Nho Tách Nước Xuất Khẩu (Dehydrated Sea Grapes)",
      nameEn: "Dehydrated Sea Grapes (Umibudo / Green Caviar)",
      collectionId: "col-seaweed",
      origin: "Khanh Hoa (Nha Trang), Vietnam",
      packagingSpec: "100g OEM Retail Box (5x20g) or 5kg Bulk Carton",
      moq: "500 kg (Air / Sea Reefer)",
      priceLabel: "FOB / Air CIF — OEM Ready",
      imageUrl: "/images/prod-sea-grapes.jpg",
      description:
        "Rong nho biển Khánh Hòa tách nước ly tâm công nghệ Nhật Bản, ngâm nước nở giòn tươi trong 3 phút, đạt chuẩn HACCP, FDA & Halal xuất khẩu Mỹ, Nhật, EU.",
      descriptionEn:
        "Japanese-tech dehydrated Nha Trang sea grapes (Umibudo) that rehydrate in 3 minutes into crisp green caviar, HACCP, FDA & Halal certified.",
      featured: false,
      specs: {
        moisture: "Salted Dehydrated",
        shelfLife: "12 months",
        hsCode: "1212.21",
        portOfLoading: "Cat Lai / Tan Son Nhat Air",
      },
    },
    {
      id: "prod-dried-seaweed",
      name: "Rong Biển Khô & Bột Rong Biển (Cottonii / Sargassum)",
      nameEn: "Dried Seaweed & Seaweed Powder (Food & Industrial)",
      collectionId: "col-seaweed",
      origin: "Ninh Thuan & Khanh Hoa, Vietnam",
      packagingSpec: "50kg Pressed Bales / 25kg PP Bags (Powder)",
      moq: "10 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cat Lai — Graded Quote",
      imageUrl: "/images/prod-seaweed.jpg",
      description:
        "Rong sụn khô (Eucheuma Cottonii), rong mơ (Sargassum) phơi sạch tạp chất thấp (< 3%) phục vụ chiết xuất Carrageenan, thực phẩm và phân bón hữu cơ sinh học.",
      descriptionEn:
        "Clean sun-dried Cottonii & Sargassum seaweed (< 3% impurities) and milled seaweed powder for carrageenan extraction, food, and organic bio-fertilizers.",
      featured: false,
      specs: {
        moisture: "Max 18% – 30%",
        shelfLife: "24 months",
        hsCode: "1212.29",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 8. BENZOIN
    {
      id: "prod-siam-benzoin",
      name: "Nhựa Cánh Kiến Trắng Nguyên Giọt (Siam Benzoin Resin — Grade 1–4)",
      nameEn: "Siam Benzoin Resin Tears (Styrax Tonkinensis — Grade 1 to 4)",
      collectionId: "col-benzoin",
      origin: "Northwest & Thanh Hoa, Vietnam",
      packagingSpec: "20kg / 25kg PE-Lined Cartons (Anti-Clumping)",
      moq: "500 kg (Air Cargo / Sea LCL)",
      priceLabel: "FOB Hai Phong / Noi Bai — Grade 1–4 Quote",
      imageUrl: "/images/prod-benzoin.jpg",
      description:
        "Nhựa cánh kiến trắng (Siam Benzoin) khai thác tự nhiên từ cây Bồ đề rừng (Styrax tonkinensis), phân loại thủ công chuẩn Grade 1 (hạt lớn trắng ngà) đến Grade 4, hương vani ngọt ấm chuyên dụng cho ngành nước hoa cao cấp Châu Âu, hương liệu và dược phẩm.",
      descriptionEn:
        "Wild-harvested Vietnamese Siam Benzoin resin (Styrax tonkinensis), hand-sorted from Grade 1 large ivory tears to Grade 4 siftings — prized for sweet balsamic vanilla notes in fine European perfumery, flavors, and pharmaceuticals.",
      featured: true,
      specs: {
        moisture: "Coniferyl Benzoate >= 65%",
        shelfLife: "36 months",
        hsCode: "1301.90",
        portOfLoading: "Hai Phong / Noi Bai Air",
      },
    },
    {
      id: "prod-benzoin-resinoid",
      name: "Nhựa Benzoin Tinh Lọc & Bột Nhựa Hương Liệu (Benzoin Siftings)",
      nameEn: "Refined Siam Benzoin Siftings & Perfumery Extraction Grade",
      collectionId: "col-benzoin",
      origin: "Thanh Hoa & Son La, Vietnam",
      packagingSpec: "25kg Double PE-Lined Cartons (Cool Storage)",
      moq: "1 MT (Air / Sea LCL)",
      priceLabel: "FOB Hai Phong — Full COA & MSDS",
      imageUrl: "/images/prod-benzoin.jpg",
      description:
        "Dòng nhựa cánh kiến trắng cỡ hạt nhỏ (Grade 3–4 / Siftings) đã sàng sạch vỏ cây và tạp chất (< 1.5%), tối ưu cho nhà máy chiết xuất nhựa hương (Resinoid), nước hoa, nến thơm và mỹ phẩm thiên nhiên.",
      descriptionEn:
        "Cleaned Grade 3–4 Siam Benzoin siftings (< 1.5% bark/impurities) tailored for industrial resinoid extraction, natural perfumery, artisanal candles, and botanical cosmetics.",
      featured: false,
      specs: {
        moisture: "Impurities < 1.5%",
        shelfLife: "36 months",
        hsCode: "1301.90",
        portOfLoading: "Hai Phong / Noi Bai Air",
      },
    },

    // 9. FROZEN FRUIT + VEGETABLE
    {
      id: "prod-iqf-tropical-fruit",
      name: "Xoài, Chanh Dây & Thanh Long Cấp Đông IQF (Frozen Fruit)",
      nameEn: "IQF Frozen Tropical Mango, Passion Fruit & Dragon Fruit",
      collectionId: "col-frozen-fruit-veg",
      origin: "Mekong Delta, Vietnam",
      packagingSpec: "10kg Bulk PE-Lined Carton or 500g/1kg OEM Pouches",
      moq: "1 x 20ft / 40ft Reefer (-18°C)",
      priceLabel: "FOB Cat Lai — Reefer Container Quote",
      imageUrl: "/images/prod-frozen-fruit.jpg",
      description:
        "Trái cây nhiệt đới chín tự nhiên cắt hạt lựu/má/puree và cấp đông nhanh siêu tốc IQF ở -40°C, giữ nguyên độ ngọt Brix, màu sắc và cấu trúc thịt quả cho ngành đồ uống, bánh kẹo & siêu thị.",
      descriptionEn:
        "Tree-ripened tropical fruits (diced mango, passion fruit cubes/puree, red dragon fruit) individually quick-frozen at -40°C, locking in natural Brix, color, and texture for F&B and retail.",
      featured: false,
      specs: {
        moisture: "Temp -18°C (IQF)",
        shelfLife: "24 months",
        hsCode: "0811.90",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-iqf-vegetables",
      name: "Rau Củ Cấp Đông IQF (Khoai Lang, Bắp Ngọt, Đậu Bắp, Sả Băm)",
      nameEn: "IQF Frozen Vegetables (Sweet Potato, Sweet Corn, Okra, Lemongrass)",
      collectionId: "col-frozen-fruit-veg",
      origin: "Mekong Delta & Lam Dong, Vietnam",
      packagingSpec: "10kg Bulk Carton or 500g/1kg OEM Retail Pouches",
      moq: "1 x 20ft Reefer (~10–12 MT)",
      priceLabel: "FOB Cat Lai — OEM Support",
      imageUrl: "/images/prod-frozen-veg.jpg",
      description:
        "Rau củ tươi sơ chế chần hơi và cấp đông nhanh IQF trong 4 giờ sau thu hoạch, đảm bảo tiêu chuẩn an toàn thực phẩm BRC, HACCP & FDA cho thị trường Nhật Bản, Hàn Quốc, EU & Mỹ.",
      descriptionEn:
        "Blanched and IQF quick-frozen Vietnamese vegetables processed within 4 hours of harvest under BRC, HACCP & FDA food safety standards.",
      featured: false,
      specs: {
        moisture: "Temp -18°C (IQF)",
        shelfLife: "24 months",
        hsCode: "0710.80",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 10. DRIED FRUIT + VEGETABLE
    {
      id: "prod-dried-mango",
      name: "Xoài & Thanh Long Sấy Dẻo Không Đường (OEM / Bulk)",
      nameEn: "Soft-Dried Tropical Mango & Dragon Fruit (No Added Sugar)",
      collectionId: "col-dried-fruit-veg",
      origin: "Mekong Delta, Vietnam",
      packagingSpec: "100g–500g OEM Zip Pouches or 10kg Bulk Carton",
      moq: "1 MT (OEM / Private Label Ready)",
      priceLabel: "FOB / Air CIF — OEM Quote",
      imageUrl: "/images/prod-dried-fruit.jpg",
      description:
        "Xoài cát chín cây và thanh long ruột đỏ sấy lạnh công nghệ thấp nhiệt, giữ trọn màu sắc tự nhiên và vitamin. Không chất bảo quản, chứng nhận BRC & Kosher.",
      descriptionEn:
        "Low-temperature soft-dried Cat Chu mango and red dragon fruit retaining vibrant color and aroma. Zero preservatives, no added sugar, bulk or retail OEM pouches.",
      featured: false,
      specs: {
        moisture: "14% – 18%",
        shelfLife: "12 months",
        hsCode: "0804.50",
        portOfLoading: "Cat Lai / Tan Son Nhat Air",
      },
    },
    {
      id: "prod-dried-veg-chips",
      name: "Rau Củ Sấy Giòn Chân Không (Mít, Khoai Lang, Khoai Môn, Chuối)",
      nameEn: "Vacuum-Fried Crispy Fruit & Vegetable Chips (Jackfruit, Taro, Sweet Potato)",
      collectionId: "col-dried-fruit-veg",
      origin: "Dak Lak & Dong Nai, Vietnam",
      packagingSpec: "100g–500g OEM Foil Pouches or 5kg Bulk Carton",
      moq: "1 MT (LCL / Air Cargo)",
      priceLabel: "FOB Cat Lai — Private Label Quote",
      imageUrl: "/images/prod-dried-veg.jpg",
      description:
        "Trái cây và rau củ sấy giòn bằng công nghệ chiên chân không nhiệt độ thấp (Vacuum Frying), ít dầu, giữ nguyên vị ngọt tự nhiên và độ giòn xốp cho các chuỗi snack lành mạnh toàn cầu.",
      descriptionEn:
        "Low-temperature vacuum-fried crispy jackfruit, purple sweet potato, taro, and mixed vegetable chips — low oil absorption, 100% natural crunch for global healthy snack brands.",
      featured: false,
      specs: {
        moisture: "Max 4.0%",
        shelfLife: "12 months",
        hsCode: "2008.99",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 11. SACHA INCHI (3 Dedicated Export Products with Real Factory Galleries)
    {
      id: "prod-sacha-inchi-nuts",
      name: "Sacha Inchi Nuts (Nhân Hạt Sacha Inchi Tách Vỏ Xuất Khẩu)",
      nameEn: "Sacha Inchi Nuts (Raw Shelled & Roasted Kernels)",
      collectionId: "col-sacha-inchi",
      origin: "Central Highlands & Northwest, Vietnam",
      packagingSpec: "5kg / 10kg Vacuum-Sealed PE Bags — 20kg Export Carton (or OEM)",
      moq: "1 MT (Air Cargo / Sea LCL)",
      priceLabel: "FOB Cat Lai / Hai Phong — Factory Direct",
      imageUrl: "/images/sacha-nuts-1.jpg",
      gallery: [
        "/images/sacha-nuts-tray.jpg",
        "/images/sacha-nuts-crate.jpg",
        "/images/sacha-nuts-vacuum.jpg",
        "/images/sacha-nuts-bulk.jpg",
      ],
      description:
        "Hạt Sacha Inchi (Plukenetia volubilis) tách vỏ sạch nguyên hạt tuyển chọn trực tiếp tại xưởng SI IMPORT & EXPORT, màu trắng ngà tự nhiên, không hư mốc, giàu Omega 3-6-9 (> 45% hàm lượng dầu) và đạm thực vật (~28%), đóng gói hút chân không xuất khẩu.",
      descriptionEn:
        "Premium highland-grown Vietnamese Sacha Inchi Nuts (Plukenetia volubilis), cleanly shelled, hand-graded ivory whole kernels sorted directly at our processing facility. Naturally rich in plant-based Omega 3-6-9 fatty acids (> 45% oil content) and complete protein (~28%), available raw or lightly roasted and vacuum-sealed in 5kg/10kg export packs.",
      featured: true,
      specs: {
        moisture: "Max 5.5%",
        shelfLife: "18 months",
        hsCode: "1207.99",
        portOfLoading: "Cat Lai / Hai Phong Port",
      },
    },
    {
      id: "prod-sacha-inchi-oil",
      name: "Sacha Inchi Oil (Dầu Sacha Inchi Ép Lạnh Nguyên Chất)",
      nameEn: "Sacha Inchi Oil (Cold-Pressed Extra Virgin Omega 3-6-9)",
      collectionId: "col-sacha-inchi",
      origin: "Central Highlands, Vietnam",
      packagingSpec: "5L / 20L Food-Grade Jerrycans in Export Cartons or 190kg Drums",
      moq: "500 Liters (Air / Sea LCL — OEM Available)",
      priceLabel: "FOB Cat Lai — Full COA & Omega Lab Test",
      imageUrl: "/images/sacha-oil-press.jpg",
      gallery: [
        "/images/sacha-oil-scale.jpg",
        "/images/sacha-oil-cartons.jpg",
      ],
      description:
        "Dầu Sacha Inchi nguyên chất 100% ép lạnh thủy lực trực tiếp tại nhà máy SI IMPORT & EXPORT không qua tinh luyện hóa học, giữ trọn hàm lượng Omega-3 thực vật (ALA >= 45%), Omega-6 (~35%) và Vitamin E tự nhiên. Đóng can 5L/20L tiêu chuẩn xuất khẩu cho thực phẩm chức năng, dược phẩm và mỹ phẩm.",
      descriptionEn:
        "100% pure Extra Virgin Sacha Inchi Oil mechanically cold-pressed in small batches on stainless-steel hydraulic presses without chemical refining or solvents. Retains >= 45% plant-based Omega-3 (ALA), ~35% Omega-6, and natural tocopherols (Vitamin E). Packed in accurately weighed 5L/20L food-grade jerrycans inside export master cartons or 190kg steel drums.",
      featured: false,
      specs: {
        moisture: "Omega-3 (ALA) >= 45%",
        shelfLife: "24 months",
        hsCode: "1515.90",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-sacha-inchi-powder",
      name: "Sacha Inchi Powder (Bột Đạm Thực Vật Sacha Inchi 60% Protein)",
      nameEn: "Sacha Inchi Powder (60% Plant-Based Vegan Protein Powder)",
      collectionId: "col-sacha-inchi",
      origin: "Central Highlands, Vietnam",
      packagingSpec: "10kg / 25kg Foil-Lined Kraft Bags or Custom OEM Pouches",
      moq: "500 kg (Air / Sea LCL)",
      priceLabel: "FOB Cat Lai — Gluten-Free & Non-GMO",
      imageUrl: "/images/sacha-powder-main.jpg",
      gallery: ["/images/sacha-powder-mill.jpg"],
      description:
        "Bột đạm thực vật Sacha Inchi nghiền mịn 80–100 Mesh từ bánh hạt sau ép lạnh, hàm lượng Protein thực vật đạt 58% – 62%, giàu đầy đủ 9 axit amin thiết yếu, không Gluten, không biến đổi gen (Non-GMO), dễ hòa tan cho ngành đồ uống dinh dưỡng, thực phẩm thuần chay và làm bánh.",
      descriptionEn:
        "Finely milled (80–100 Mesh) defatted Sacha Inchi Protein Powder produced from cold-pressed Sacha Inchi kernels. Delivers 58%–62% complete plant-based protein with all 9 essential amino acids, naturally Gluten-Free, Soy-Free, Dairy-Free, and Non-GMO — ideal for vegan sports nutrition, functional smoothies, health bars, and bakery formulations.",
      featured: false,
      specs: {
        moisture: "Protein 58%–62% | Max 7% Moisture",
        shelfLife: "18 months",
        hsCode: "2106.10",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
  ],
  inquiries: [
    {
      id: "RFQ-2026-084",
      createdAt: "2026-12-03T09:15:00Z",
      status: "New",
      buyerName: "Henrik Lindqvist",
      companyName: "Nordic Botanicals & Fragrance AB",
      email: "procurement@nordicbotanicals.se",
      phone: "+46 8 555 0192",
      destinationPort: "Port of Gothenburg, Sweden",
      incoterms: "CIF",
      message:
        "Looking for 1,000 kg Siam Benzoin Resin Grade 1-2 with full COA/MSDS and 2 MT Roasted Sacha Inchi Kernels. Please quote air & sea freight options.",
      items: [
        {
          productId: "prod-siam-benzoin",
          productName: "Siam Benzoin Resin Tears (Styrax Tonkinensis — Grade 1 to 4)",
          quantity: "1,000 kg (Grade 1–2)",
          moq: "500 kg (Air Cargo / Sea LCL)",
        },
        {
          productId: "prod-sacha-inchi-seeds",
          productName: "Roasted Sacha Inchi Seeds & Raw Shelled Kernels",
          quantity: "2 MT",
          moq: "1 MT (Air / Sea LCL)",
        },
      ],
    },
    {
      id: "RFQ-2026-081",
      createdAt: "2026-12-01T14:40:00Z",
      status: "Quoted",
      buyerName: "Markus Weber",
      companyName: "Alpen Eco & Tropical Foods GmbH",
      email: "m.weber@alpenfoods.de",
      phone: "+49 89 5550 8821",
      destinationPort: "Port of Hamburg, Germany",
      incoterms: "FOB",
      message:
        "Requesting FOB quote for 1x20ft Reefer IQF Tropical Mango/Passion Fruit and 2,000 sets Coconut Shell Bowls with laser-engraved logo.",
      items: [
        {
          productId: "prod-iqf-tropical-fruit",
          productName: "IQF Frozen Tropical Mango, Passion Fruit & Dragon Fruit",
          quantity: "1 x 20ft Reefer",
          moq: "1 x 20ft / 40ft Reefer (-18°C)",
        },
        {
          productId: "prod-coconut-bowls",
          productName: "Handcrafted Polished Coconut Shell Bowls & Spoons",
          quantity: "2,000 sets",
          moq: "1,000 Sets (Custom Laser Logo)",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Sample multi-image galleries per collection (editable per product in /admin)
// ---------------------------------------------------------------------------
const COLLECTION_GALLERIES: Record<string, string[]> = {
  "col-coconut": ["/images/prod-coconut.jpg", "/images/prod-vco-oil.jpg", "/images/hero-agri.jpg"],
  "col-eco-friendly": ["/images/prod-eco-friendly.jpg", "/images/prod-handicraft.jpg", "/images/hero-agri.jpg"],
  "col-fruits-vegetables": ["/images/prod-fresh-fruits.jpg", "/images/prod-dried-fruit.jpg", "/images/hero-agri.jpg"],
  "col-herbs": ["/images/prod-herbs.jpg", "/images/hero-agri.jpg"],
  "col-incense-raw": ["/images/prod-incense-raw.jpg", "/images/prod-benzoin.jpg", "/images/hero-agri.jpg"],
  "col-rattan": ["/images/prod-rattan.jpg", "/images/prod-handicraft.jpg", "/images/hero-agri.jpg"],
  "col-seaweed": ["/images/prod-sea-grapes.jpg", "/images/prod-seaweed.jpg", "/images/hero-agri.jpg"],
  "col-benzoin": ["/images/prod-benzoin.jpg", "/images/prod-incense-raw.jpg", "/images/hero-agri.jpg"],
  "col-frozen-fruit-veg": ["/images/prod-frozen-fruit.jpg", "/images/prod-frozen-veg.jpg", "/images/prod-fresh-fruits.jpg"],
  "col-dried-fruit-veg": ["/images/prod-dried-veg.jpg", "/images/prod-dried-fruit.jpg", "/images/hero-agri.jpg"],
  "col-sacha-inchi": ["/images/prod-sacha-inchi.jpg", "/images/hero-agri.jpg"],
};

const LONG_FORM_APPENDIX_VI =
  "\n\nQuy trình sản xuất được giám sát bởi đội ngũ QC tại nhà máy theo tiêu chuẩn ISO 22000 & HACCP. Mỗi lô hàng đều được lấy mẫu lưu, kiểm tra cảm quan, độ ẩm và các chỉ tiêu vi sinh trước khi đóng container.\n\nSI IMPORT & EXPORT hỗ trợ gửi mẫu thử miễn phí, tùy chỉnh quy cách đóng gói theo yêu cầu thị trường đích và cung cấp đầy đủ bộ chứng từ xuất khẩu (C/O, Phytosanitary, Fumigation, COA).";
const LONG_FORM_APPENDIX_EN =
  "\n\nProduction is supervised by our in-house QC team under ISO 22000 & HACCP. Every lot is retained-sampled and checked for sensory quality, moisture, and microbiology before container stuffing.\n\nSI IMPORT & EXPORT provides complimentary samples, destination-specific packaging, and a complete export document set (C/O, Phytosanitary, Fumigation, COA).";

DEFAULT_SITE_CONFIG.products = DEFAULT_SITE_CONFIG.products.map((p) => ({
  ...p,
  gallery:
    p.gallery && p.gallery.length > 0
      ? p.gallery
      : (COLLECTION_GALLERIES[p.collectionId] ?? []).filter(
          (url) => url !== p.imageUrl
        ),
  description: p.description + LONG_FORM_APPENDIX_VI,
  descriptionEn: p.descriptionEn ? p.descriptionEn + LONG_FORM_APPENDIX_EN : p.descriptionEn,
}));
