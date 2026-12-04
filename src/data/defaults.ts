import { SiteConfig, ThemeConfig, ThemePresetId } from "@/types/site";

export const THEME_PRESETS: Record<
  Exclude<ThemePresetId, "custom">,
  { labelVi: string; labelEn: string; theme: ThemeConfig }
> = {
  "eco-agri": {
    labelVi: "Editorial Limestone & Terracotta",
    labelEn: "Editorial Terracotta",
    theme: {
      presetId: "eco-agri",
      primaryColor: "#2C4035",
      accentColor: "#B8432E",
      backgroundColor: "#F3F1EC",
      cardColor: "#FAF9F6",
      textColor: "#141413",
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
    readTime: "4 phút đọc",
    tagVi: "Cà phê & EUDR",
    tagEn: "Coffee & EUDR",
    titleVi: "Niên vụ Robusta Tây Nguyên 2026: Lô hàng truy xuất GPS đạt chuẩn EUDR tăng mạnh",
    titleEn: "2026 Central Highlands Robusta Harvest: EUDR Polygon-Mapped Lots Surge",
    summaryVi:
      "Hệ thống định vị vùng trồng giúp hơn 85% lô cà phê nhân xuất khẩu sang EU thông quan nhanh chóng theo quy định chống phá rừng.",
    summaryEn:
      "Polygon GPS mapping enables over 85% of export green coffee lots to clear EU Deforestation Regulation checks seamlessly.",
    bodyVi: [
      "Bước vào cao điểm thu hoạch niên vụ 2026–2027 tại Đắk Lắk và Lâm Đồng, nhu cầu từ các nhà rang xay Châu Âu đang dịch chuyển mạnh sang các lô hàng Robusta sàng 18 có đầy đủ tọa độ GeoJSON và hồ sơ truy xuất nguồn gốc EUDR.",
      "SI IMPORT & EXPORT COMPANY LIMITED đã hoàn thiện số hóa 100% vùng liên kết nông hộ, giúp đối tác nhập khẩu tại Đức, Ý, Hà Lan và Thụy Điển nhận trọn bộ hồ sơ DDS (Due Diligence Statement) ngay khi tàu rời cảng Cát Lái.",
      "Dự báo giá FOB Robusta Grade 1 sẽ duy trì ở vùng ổn định trong quý I/2027 nhờ sản lượng trái chín đạt tỷ lệ cao và quy trình chế biến ướt cải tiến giúp giảm tỷ lệ hạt đen vỡ xuống dưới 0.5%."
    ],
    bodyEn: [
      "Entering peak 2026–2027 harvest across Dak Lak and Lam Dong, European roasters are accelerating procurement of Screen 18 Robusta backed by verified GeoJSON polygon coordinates and EUDR Due Diligence Statements.",
      "SI IMPORT & EXPORT COMPANY LIMITED has digitized 100% of its cooperative sourcing network, enabling buyers in Germany, Italy, Netherlands, and Sweden to receive complete compliance dossiers upon vessel departure.",
      "FOB Robusta Grade 1 pricing is projected to remain well-supported through Q1 2027, driven by higher ripe-cherry ratios and wet-polishing upgrades keeping black/broken defects under 0.5%."
    ],
    imageUrl: "/images/prod-coffee.jpg",
  },
  {
    id: "news-2",
    date: "19.11.2026",
    readTime: "3 phút đọc",
    tagVi: "Sản phẩm Dừa",
    tagEn: "Coconut Exports",
    titleVi: "Nhu cầu cơm dừa nạo sấy, mụn dừa và bát gáo dừa Bến Tre tăng 30% tại EU & Mỹ",
    titleEn: "EU & US Demand for Ben Tre Desiccated Coconut, Coco Peat & Eco Bowls Rises 30%",
    summaryVi:
      "Các chuỗi bán lẻ xanh ưu tiên dòng sản phẩm chế biến sâu từ dừa và đồ thủ công tự nhiên có chứng nhận FSC / ISO.",
    summaryEn:
      "Green retailers are accelerating orders for value-added coconut derivatives and sustainable handcrafted tableware.",
    bodyVi: [
      "Bến Tre tiếp tục khẳng định vị thế trung tâm chế biến dừa hàng đầu Đông Nam Á với chuỗi giá trị không rác thải (Zero-Waste): từ cơm dừa nạo sấy High Fat, dầu dừa ép lạnh VCO đến mụn dừa ép khối Low-EC và bát gáo dừa thủ công.",
      "Trong 6 tháng qua, đơn đặt hàng kết hợp nhiều dòng sản phẩm dừa trong cùng container ghép (Consolidated FCL) của SI IMPORT & EXPORT tăng trưởng trên 30%, giúp khách hàng tối ưu chi phí vận tải biển.",
      "Tất cả lô hàng cơm dừa và dầu dừa đều được kiểm định vi sinh độc lập (SGS / Eurofins) và hỗ trợ đầy đủ chứng nhận Halal, Kosher & Organic theo từng thị trường đích."
    ],
    bodyEn: [
      "Ben Tre continues to lead Southeast Asia's zero-waste coconut value chain — spanning High-Fat desiccated coconut, cold-pressed VCO, buffered low-EC coco peat blocks, and reclaimed coconut shell tableware.",
      "Over the past 6 months, multi-SKU consolidated FCL orders through SI IMPORT & EXPORT grew by over 30%, allowing importers to optimize ocean freight economics.",
      "Every food-grade coconut lot undergoes independent SGS/Eurofins microbiology screening with Halal, Kosher, and Organic documentation tailored to destination regulations."
    ],
    imageUrl: "/images/prod-coconut.jpg",
  },
  {
    id: "news-3",
    date: "05.11.2026",
    readTime: "3 phút đọc",
    tagVi: "Gia vị & Thú cưng",
    tagEn: "Spices & Pet Chews",
    titleVi: "Gỗ cà phê gặm cho thú cưng & Quế Cassia Việt Nam dẫn đầu xu hướng tự nhiên",
    titleEn: "Vietnamese Coffee Wood Pet Chews & Cassia Cinnamon Lead Natural Export Trends",
    summaryVi:
      "Các nhà nhập khẩu tại Đức, Nhật Bản và Hoa Kỳ tăng mạnh đơn hàng đồ chơi thú cưng 100% từ gỗ cà phê và xơ dừa tự nhiên.",
    summaryEn:
      "Importers in Germany, Japan, and the US are expanding orders for 100% natural coffee wood and coco-fiber pet chews.",
    bodyVi: [
      "Xu hướng tiêu dùng bền vững cho thú cưng (Eco-Pet Care) tại Châu Âu và Bắc Mỹ đang tạo đà tăng trưởng bứt phá cho sản phẩm thanh gỗ cà phê gặm cho chó, thanh mía sấy và bóng xơ dừa từ Việt Nam.",
      "Nhờ nguồn gỗ cành cà phê già thu hoạch định kỳ hàng năm tại Tây Nguyên, sản phẩm không gây chặt phá rừng, không chứa caffeine, cực kỳ bền chắc và an toàn cho răng miệng thú cưng.",
      "SI IMPORT & EXPORT cung cấp trọn gói dịch vụ OEM từ phân loại size XS–XL, sấy khử trùng nhiệt (Heat Treatment), gắn tem treo thương hiệu riêng đến kiểm dịch thực vật xuất khẩu."
    ],
    bodyEn: [
      "The Eco-Pet Care movement across Europe and North America is driving surging demand for Vietnamese coffee wood dog chews, dried sugarcane sticks, and natural coco-fiber pet toys.",
      "Sourced from annual pruning of mature highland coffee trees, coffee wood chews are deforestation-free, caffeine-free, splinter-safe, and naturally support canine dental health.",
      "SI IMPORT & EXPORT provides turnkey OEM fulfillment including XS–XL sizing, kiln heat treatment, private-label hangtags, and phytosanitary export clearance."
    ],
    imageUrl: "/images/prod-pet-chew.jpg",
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
    logoUrl: "",
    heroHeadlineVi: "Kiến tạo Chuẩn mực Xuất khẩu Nông sản Việt ra Thế giới",
    heroHeadlineEn: "Defining the Global Standard for Vietnamese Agricultural Export",
    heroSubtitleVi:
      "SI IMPORT & EXPORT COMPANY LIMITED cung ứng trọn gói 8 dòng hàng xuất khẩu chủ lực: Sản phẩm từ Dừa, Trái cây & Hạt, Gia vị & Cà phê, Thủ công mỹ nghệ Eco, Hữu cơ, Thức ăn chăn nuôi, Rong biển và Sản phẩm thú cưng tự nhiên.",
    heroSubtitleEn:
      "Direct sourcing, factory-level QC, and container logistics across 8 specialized Vietnamese export collections — from coconut derivatives and fine spices to eco-handicrafts and natural pet chews.",
    heroImageUrl: "/images/hero-agri.jpg",
    contactEmail: "export@siimportexport.com",
    contactPhone: "+84 28 3899 6868",
    contactAddressVi: "Tầng 12, Tòa nhà Thương Mại Quốc Tế, Quận 1, TP. Hồ Chí Minh, Việt Nam",
    contactAddressEn: "Level 12, International Trade Tower, District 1, Ho Chi Minh City, Vietnam",
    contactPerson: "Ban Kinh Doanh Xuất Nhập Khẩu — SI Import & Export",
    whatsappOrZalo: "+84909886248",
    taxOrLicense: "Enterprise Code / MST: 0318492011",
    socials: {
      whatsapp: "https://wa.me/84909886248",
      zalo: "https://zalo.me/84909886248",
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
    imageUrl: "/images/prod-coffee.jpg",
    stats: [
      { id: "s1", value: 38, suffix: "+", labelVi: "Quốc gia & Thị trường", labelEn: "Export Markets" },
      { id: "s2", value: 14500, suffix: "+", labelVi: "Tấn Hàng Hóa / Năm", labelEn: "Metric Tons / Year" },
      { id: "s3", value: 8, suffix: "", labelVi: "Bộ Sưu Tập Chủ Lực", labelEn: "Export Collections" },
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
  collections: [
    {
      id: "col-coconut",
      nameVi: "Sản Phẩm Từ Dừa",
      nameEn: "Coconut Products",
      descriptionVi: "Cơm dừa nạo sấy, dầu dừa nguyên chất VCO, mụn dừa ép khối và than gáo dừa Bến Tre.",
      descriptionEn: "Desiccated coconut, virgin coconut oil, coco peat blocks & shell charcoal from Ben Tre.",
      imageUrl: "/images/prod-coconut.jpg",
    },
    {
      id: "col-fruits-nuts",
      nameVi: "Trái Cây, Rau Củ & Hạt",
      nameEn: "Fruits, Vegetables & Nuts",
      descriptionVi: "Hạt điều W320, trái cây sấy dẻo không đường, trái cây đóng hộp & rau củ xuất khẩu.",
      descriptionEn: "AFI W320 cashews, soft-dried tropical fruits, canned fruits in syrup & fresh produce.",
      imageUrl: "/images/prod-dried-fruit.jpg",
    },
    {
      id: "col-spices-coffee",
      nameVi: "Thảo Mộc, Gia Vị & Cà Phê",
      nameEn: "Herbs, Spices & Coffee",
      descriptionVi: "Cà phê nhân Robusta, tiêu đen ASTA, quế điếu Cassia, hoa hồi & tinh dầu tự nhiên.",
      descriptionEn: "Robusta green coffee, ASTA black pepper, Cassia quills, star anise & essential oils.",
      imageUrl: "/images/prod-pepper.jpg",
    },
    {
      id: "col-handicrafts",
      nameVi: "Thủ Công Mỹ Nghệ & Eco",
      nameEn: "Handicrafts & Eco Goods",
      descriptionVi: "Bát gáo dừa, muỗng gỗ dừa, ống hút tre và giỏ cói mây tre đan thân thiện môi trường.",
      descriptionEn: "Handcrafted coconut shell bowls, bamboo straws, seagrass & rattan homeware.",
      imageUrl: "/images/prod-handicraft.jpg",
    },
    {
      id: "col-organic-grains",
      nameVi: "Hữu Cơ & Ngũ Cốc",
      nameEn: "Organic & Grains",
      descriptionVi: "Gạo thơm ST25, tinh bột sắn, bột củ năng hữu cơ và các loại hạt đậu xuất khẩu.",
      descriptionEn: "ST25 fragrant rice, organic tapioca/arrowroot starch powder & dried lotus seeds.",
      imageUrl: "/images/prod-rice.jpg",
    },
    {
      id: "col-animal-feed",
      nameVi: "Thức Ăn Chăn Nuôi & Phụ Phẩm",
      nameEn: "Animal Feed & Agro Waste",
      descriptionVi: "Viên nén bã mía, bã mía ủ chua, bột cá biển độ đạm cao & phụ phẩm nông nghiệp.",
      descriptionEn: "Sugarcane bagasse pellets, bagasse silage, marine fish meal & agro-biomass feeds.",
      imageUrl: "/images/prod-animal-feed.jpg",
    },
    {
      id: "col-seaweed-seafood",
      nameVi: "Rong Biển & Thủy Sản Khô",
      nameEn: "Seaweed & Dried Seafood",
      descriptionVi: "Rong nho tách nước, rong biển khô, bột rong biển và thủy sản khô đạt chuẩn xuất khẩu.",
      descriptionEn: "Dehydrated sea grapes, dried seaweed, seaweed powder & export dried seafood.",
      imageUrl: "/images/prod-seaweed.jpg",
    },
    {
      id: "col-pet-products",
      nameVi: "Sản Phẩm Thú Cưng Tự Nhiên",
      nameEn: "Natural Pet Products",
      descriptionVi: "Gỗ cà phê gặm cho chó, thanh mía sấy, gỗ quế và bóng/thảm xơ dừa tự nhiên cho thú cưng.",
      descriptionEn: "Natural coffee wood dog chews, dried sugarcane sticks, coco chew balls & reptile mats.",
      imageUrl: "/images/prod-pet-chew.jpg",
    },
  ],
  products: [
    // 1. COCONUT PRODUCTS
    {
      id: "prod-desiccated-coconut",
      name: "Cơm Dừa Nạo Sấy Xuất Khẩu (High Fat — Fine / Medium)",
      nameEn: "Desiccated Coconut High Fat (Fine / Medium Grade)",
      collectionId: "col-coconut",
      origin: "Bến Tre, Việt Nam",
      packagingSpec: "Bao Kraft 4 lớp lót PE 25kg / 50kg (Chống ẩm)",
      moq: "12.5 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Báo giá theo tuần",
      imageUrl: "/images/prod-coconut.jpg",
      description:
        "Cơm dừa nạo sấy trắng tự nhiên từ thủ phủ dừa Bến Tre, hàm lượng chất béo >= 63%, không chất tẩy trắng, hương thơm béo ngậy chuẩn bánh kẹo công nghiệp EU & Trung Đông.",
      descriptionEn:
        "Naturally white Ben Tre desiccated coconut with >= 63% fat content, sulfite-free options available, ideal for European and MENA confectionery & bakery manufacturers.",
      featured: true,
      specs: {
        moisture: "Max 3.0%",
        shelfLife: "12 tháng / months",
        hsCode: "0801.11",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-virgin-coconut-oil",
      name: "Dầu Dừa Nguyên Chất Ép Lạnh (Virgin Coconut Oil - VCO)",
      nameEn: "Cold-Pressed Virgin Coconut Oil (Organic VCO)",
      collectionId: "col-coconut",
      origin: "Bến Tre, Việt Nam",
      packagingSpec: "Phuy 190kg / Flexibag 21 MT / Hũ thủy tinh OEM",
      moq: "5 MT hoặc 1 x 20ft FCL",
      priceLabel: "FOB / CIF — Hỗ trợ OEM",
      imageUrl: "/images/prod-coconut.jpg",
      description:
        "Dầu dừa nguyên chất ép lạnh ly tâm từ cơm dừa tươi trong 24h, trong suốt tự nhiên, hàm lượng Axit Lauric >= 48%, đạt chuẩn USDA Organic & EU Organic.",
      descriptionEn:
        "Centrifuge cold-pressed Virgin Coconut Oil extracted from fresh coconut meat, crystal clear with >= 48% Lauric Acid, USDA & EU Organic certified.",
      featured: false,
      specs: {
        moisture: "Max 0.1%",
        shelfLife: "24 tháng / months",
        hsCode: "1513.11",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-coco-peat",
      name: "Mụn Dừa Ép Khối 5kg & Xơ Dừa Xuất Khẩu (Low EC)",
      nameEn: "Washed Low-EC Coco Peat 5kg Blocks & Coir Fiber",
      collectionId: "col-coconut",
      origin: "Bến Tre & Trà Vinh, Việt Nam",
      packagingSpec: "Khối ép 5kg (200 khối/pallet) — 20–24 MT / 40ft HC",
      moq: "22 MT (1 x 40ft HC)",
      priceLabel: "FOB Cát Lái — Giá xưởng",
      imageUrl: "/images/prod-coconut.jpg",
      description:
        "Mụn dừa đã qua xử lý xả chát độ dẫn điện thấp (EC < 0.5 mS/cm), độ nở đạt 70–75 lít/khối 5kg, chuyên dùng cho nhà kính công nghệ cao tại Hà Lan, Hàn Quốc, Nhật Bản và Mỹ.",
      descriptionEn:
        "Buffered low-EC (< 0.5 mS/cm) washed coco peat 5kg briquettes yielding 70–75L expansion, engineered for commercial hydroponic greenhouses in EU, US, Korea & Japan.",
      featured: false,
      specs: {
        moisture: "15% – 18%",
        shelfLife: "36 tháng / months",
        hsCode: "5305.00",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 2. FRUITS, VEGETABLES & NUTS
    {
      id: "prod-cashew-w320",
      name: "Hạt Điều Nhân Trắng W320 Chuẩn AFI Xuất Khẩu",
      nameEn: "Whole White Cashew Kernels W320 (AFI Grade)",
      collectionId: "col-fruits-nuts",
      origin: "Bình Phước, Việt Nam",
      packagingSpec: "Hút chân không 22.68kg (50lbs) / Thùng carton",
      moq: "16 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Yêu cầu báo giá",
      imageUrl: "/images/prod-cashew.jpg",
      description:
        "Hạt điều nhân trắng nguyên hạt W320 từ thủ phủ điều Bình Phước. Màu trắng ngà tự nhiên, giòn béo đặc trưng, đóng gói hút chân không bơm khí Nitơ bảo quản tối ưu.",
      descriptionEn:
        "Premium AFI-grade W320 whole cashew kernels sourced from Binh Phuoc. Natural ivory color, sweet creamy crunch, nitrogen-flushed vacuum packs.",
      featured: true,
      specs: {
        moisture: "Max 5.0%",
        shelfLife: "18 tháng / months",
        hsCode: "0801.32",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-dried-mango",
      name: "Xoài & Thanh Long Sấy Dẻo Không Đường (OEM / Bulk)",
      nameEn: "Soft-Dried Tropical Mango & Dragon Fruit (No Added Sugar)",
      collectionId: "col-fruits-nuts",
      origin: "Đồng bằng Sông Cửu Long, Việt Nam",
      packagingSpec: "Túi Zip OEM 100g–500g hoặc Bulk 10kg/Carton",
      moq: "1 MT (Hỗ trợ OEM / Private Label)",
      priceLabel: "FOB / Air CIF — Báo giá OEM",
      imageUrl: "/images/prod-dried-fruit.jpg",
      description:
        "Xoài cát chín cây và thanh long ruột đỏ sấy lạnh công nghệ thấp nhiệt, giữ trọn màu sắc tự nhiên và vitamin. Không chất bảo quản, chứng nhận BRC & Kosher.",
      descriptionEn:
        "Low-temperature soft-dried Cat Chu mango and red dragon fruit retaining vibrant color and aroma. Zero preservatives, no added sugar, bulk or retail OEM pouches.",
      featured: false,
      specs: {
        moisture: "14% – 18%",
        shelfLife: "12 tháng / months",
        hsCode: "0804.50",
        portOfLoading: "Cat Lai / Tan Son Nhat Air",
      },
    },
    {
      id: "prod-canned-fruits",
      name: "Nhãn, Vải & Đào Ngâm Đóng Hộp Xuất Khẩu (In Light Syrup)",
      nameEn: "Canned Longan, Lychee & Peach in Light Syrup",
      collectionId: "col-fruits-nuts",
      origin: "Đồng bằng Sông Cửu Long, Việt Nam",
      packagingSpec: "Lon thiếc 565g (20oz) / 3kg (A10) — 24 lon/thùng",
      moq: "1 x 20ft FCL (~1,800 Cartons)",
      priceLabel: "FOB Cát Lái — Hỗ trợ nhãn riêng",
      imageUrl: "/images/prod-dried-fruit.jpg",
      description:
        "Trái cây nhiệt đới tuyển chọn đóng hộp trong nước đường thanh nhẹ (Brix 14–16%), giữ độ giòn tự nhiên, dây chuyền tiệt trùng đạt chuẩn HACCP & FDA.",
      descriptionEn:
        "Selected tropical longan, lychee, and yellow peach packed in light syrup (14–16% Brix), crisp texture, processed on HACCP & FDA-registered canning lines.",
      featured: false,
      specs: {
        moisture: "Brix 14–16%",
        shelfLife: "24 tháng / months",
        hsCode: "2008.99",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 3. HERBS, SPICES & COFFEE
    {
      id: "prod-robusta-g1",
      name: "Cà Phê Nhân Robusta Grade 1 Sàng 18 (EUDR Ready)",
      nameEn: "Robusta Grade 1 Screen 18 Green Coffee (EUDR)",
      collectionId: "col-spices-coffee",
      origin: "Đắk Lắk, Việt Nam",
      packagingSpec: "Bao đay 60kg / Bao Jumbo 1 MT (Lót GrainPro)",
      moq: "19.2 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Báo giá theo sàn London",
      imageUrl: "/images/prod-coffee.jpg",
      description:
        "Cà phê nhân xanh Robusta chế biến ướt & mật ong từ vùng cao nguyên Đắk Lắk. Hạt đồng đều sàng 18, đen vỡ < 0.5%, đầy đủ dữ liệu định vị GPS chuẩn EUDR.",
      descriptionEn:
        "Wet-polished & honey-processed Robusta green beans from Dak Lak highlands. Uniform screen 18 sizing, black/broken < 0.5%, fully EUDR polygon-mapped.",
      featured: true,
      specs: {
        moisture: "Max 12.5%",
        shelfLife: "24 tháng / months",
        hsCode: "0901.11",
        portOfLoading: "Cat Lai / Hai Phong",
      },
    },
    {
      id: "prod-black-pepper",
      name: "Tiêu Đen Xuất Khẩu 550g/l (ASTA Clean / Steam Sterilized)",
      nameEn: "Vietnamese Black Pepper 550g/l ASTA Clean",
      collectionId: "col-spices-coffee",
      origin: "Gia Lai & Phú Quốc, Việt Nam",
      packagingSpec: "Bao PP/PE 25kg hoặc 50kg",
      moq: "5 MT (LCL / 20ft FCL)",
      priceLabel: "FOB / CIF — Báo giá theo ngày",
      imageUrl: "/images/prod-pepper.jpg",
      description:
        "Hồ tiêu đen dung trọng cao 550g/l – 570g/l, hàm lượng Piperine >= 4.2%, xử lý làm sạch chuẩn ASTA và tiệt trùng hơi nước đáp ứng chuẩn EU/FDA.",
      descriptionEn:
        "Sun-dried high-density black peppercorns (550–570 g/l), piperine >= 4.2%, steam-sterilizable and ASTA-cleaned to US FDA & EU MRL thresholds.",
      featured: false,
      specs: {
        moisture: "Max 12.0%",
        shelfLife: "24 tháng / months",
        hsCode: "0904.11",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-cassia-cinnamon",
      name: "Quế Điếu Cassia, Hoa Hồi & Tinh Dầu Tự Nhiên",
      nameEn: "Cassia Cinnamon Quills, Star Anise & Essential Oils",
      collectionId: "col-spices-coffee",
      origin: "Yên Bái & Lạng Sơn, Việt Nam",
      packagingSpec: "Thùng carton 10kg/20kg (Gia vị) hoặc Can 25kg (Tinh dầu)",
      moq: "3 MT (Air / Sea LCL)",
      priceLabel: "FOB Hải Phòng — Liên hệ",
      imageUrl: "/images/prod-cinnamon.jpg",
      description:
        "Quế điếu cạo vỏ mịn tinh dầu 3.5–4.5%, hoa hồi mùa thu 8 cánh đều đẹp và tinh dầu quế/hồi chưng cất nguyên chất phục vụ thực phẩm & dược phẩm.",
      descriptionEn:
        "Scraped Cassia quills (3.5–4.5% oil), autumn whole star anise, and 100% pure steam-distilled cinnamon & star anise essential oils.",
      featured: false,
      specs: {
        moisture: "Max 13.5%",
        shelfLife: "24 tháng / months",
        hsCode: "0906.11",
        portOfLoading: "Hai Phong Port",
      },
    },

    // 4. HANDICRAFTS & ECO-FRIENDLY
    {
      id: "prod-coconut-bowls",
      name: "Bát Gáo Dừa & Bộ Muỗng Nĩa Gỗ Dừa Thủ Công",
      nameEn: "Handcrafted Polished Coconut Shell Bowls & Spoons",
      collectionId: "col-handicrafts",
      origin: "Bến Tre, Việt Nam",
      packagingSpec: "Thùng carton 100 cái (Bọc giấy chống sốc / Hộp quà OEM)",
      moq: "1,000 Bộ (Hỗ trợ khắc Laser Logo)",
      priceLabel: "FOB Cát Lái — Giá xuất xưởng",
      imageUrl: "/images/prod-handicraft.jpg",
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
      id: "prod-bamboo-straws",
      name: "Ống Hút Tre Tự Nhiên & Gia Dụng Tre Xuất Khẩu",
      nameEn: "Natural Reusable Bamboo Straws & Eco Kitchenware",
      collectionId: "col-handicrafts",
      origin: "Thanh Hóa & Đồng Nai, Việt Nam",
      packagingSpec: "Túi vải rút OEM / Thùng carton 5,000 ống",
      moq: "10,000 Ống / Sản phẩm",
      priceLabel: "FOB / Air Express — Báo giá OEM",
      imageUrl: "/images/prod-handicraft.jpg",
      description:
        "Ống hút tre hữu cơ xử lý nhiệt không hóa chất tẩy trắng, đường kính đa dạng 6–12mm kèm cọ rửa xơ dừa và túi vải in logo xuất khẩu Châu Âu, Úc, Mỹ.",
      descriptionEn:
        "Chemical-free heat-treated natural bamboo straws (6–12mm diameter) with coconut fiber brushes and custom-printed cotton pouches.",
      featured: false,
      specs: {
        moisture: "Max 10%",
        shelfLife: "24 tháng / months",
        hsCode: "4421.91",
        portOfLoading: "Cat Lai / Hai Phong",
      },
    },
    {
      id: "prod-rattan-baskets",
      name: "Giỏ Cói, Lục Bình & Mây Tre Đan Trang Trí Nội Thất",
      nameEn: "Handwoven Seagrass, Water Hyacinth & Rattan Baskets",
      collectionId: "col-handicrafts",
      origin: "Ninh Bình & Bình Dương, Việt Nam",
      packagingSpec: "Xếp lồng (Nesting set 3 cái) / Thùng carton 5 lớp",
      moq: "500 Bộ / Container ghép LCL",
      priceLabel: "FOB Hải Phòng / Cát Lái",
      imageUrl: "/images/prod-handicraft.jpg",
      description:
        "Bộ giỏ đựng đồ và chậu cây đan tay từ cói, lục bình và mây tự nhiên xử lý chống mốc bằng sấy lò, thiết kế tối giản chuẩn Scandinavian & Japandi.",
      descriptionEn:
        "Artisan handwoven seagrass and rattan storage baskets, kiln-dried anti-mold finish, tailored for Scandinavian & minimalist home decor importers.",
      featured: false,
      specs: {
        moisture: "Max 12%",
        shelfLife: "36 tháng / months",
        hsCode: "4602.19",
        portOfLoading: "Hai Phong / Cat Lai",
      },
    },

    // 5. ORGANIC & GRAINS
    {
      id: "prod-st25-rice",
      name: "Gạo Thơm Đặc Sản ST25 Xuất Khẩu (5% Tấm)",
      nameEn: "Premium Fragrant ST25 Long-Grain Jasmine Rice",
      collectionId: "col-organic-grains",
      origin: "Sóc Trăng, Việt Nam",
      packagingSpec: "Bao PP/BOPP 5kg, 10kg, 25kg hoặc 50kg (OEM)",
      moq: "24 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Báo giá theo lô",
      imageUrl: "/images/prod-rice.jpg",
      description:
        "Gạo thơm ST25 hạt dài trắng trong, hương lá dứa tự nhiên, tách màu quang học Nhật Bản, đủ điều kiện hưởng ưu đãi thuế EVFTA vào EU và xuất khẩu Úc, Mỹ.",
      descriptionEn:
        "Award-winning ST25 fragrant long-grain white rice with natural pandan aroma, Japanese optical color-sorted, EVFTA quota eligible.",
      featured: false,
      specs: {
        moisture: "Max 14.0%",
        shelfLife: "18 tháng / months",
        hsCode: "1006.30",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-tapioca-starch",
      name: "Tinh Bột Sắn & Bột Củ Năng Hữu Cơ (Organic Starch Powder)",
      nameEn: "Native Tapioca Starch & Organic Arrowroot Powder",
      collectionId: "col-organic-grains",
      origin: "Tây Ninh, Việt Nam",
      packagingSpec: "Bao PP/Kraft 25kg / 50kg hoặc Bao Jumbo 850kg",
      moq: "19 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Báo giá công nghiệp",
      imageUrl: "/images/prod-rice.jpg",
      description:
        "Tinh bột sắn thực phẩm độ trắng >= 92%, hàm lượng tinh bột >= 85% và bột củ năng hữu cơ không gluten (Gluten-Free) cho ngành thực phẩm, bún phở và làm bánh.",
      descriptionEn:
        "Food-grade native tapioca starch (>= 85% starch, >= 92% whiteness) and organic gluten-free arrowroot powder for food processing and baking.",
      featured: false,
      specs: {
        moisture: "Max 13.0%",
        shelfLife: "24 tháng / months",
        hsCode: "1108.14",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-lotus-seeds",
      name: "Hạt Sen Khô Bóc Vỏ Thông Tâm & Đậu Xanh Hữu Cơ",
      nameEn: "Dried Peeled Cored Lotus Seeds & Organic Mung Beans",
      collectionId: "col-organic-grains",
      origin: "Đồng Tháp, Việt Nam",
      packagingSpec: "Túi hút chân không 1kg / Thùng 10kg – 20kg",
      moq: "2 MT (LCL / Air)",
      priceLabel: "FOB Cát Lái — Liên hệ",
      imageUrl: "/images/prod-rice.jpg",
      description:
        "Hạt sen khô Đồng Tháp tuyển chọn hạt to đều, bóc vỏ thông tâm sạch sẽ, hương thơm bùi tự nhiên chuyên xuất khẩu thị trường Châu Á và cộng đồng thực dưỡng toàn cầu.",
      descriptionEn:
        "Selected Dong Thap dried white lotus seeds (peeled & cored) and organic green mung beans, vacuum-packed for Asian grocery and health-food importers.",
      featured: false,
      specs: {
        moisture: "Max 12.0%",
        shelfLife: "18 tháng / months",
        hsCode: "0802.99",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 6. ANIMAL FEED & AGRO WASTE
    {
      id: "prod-bagasse-pellets",
      name: "Viên Nén Bã Mía Xuất Khẩu (Sugarcane Bagasse Pellets)",
      nameEn: "Compressed Sugarcane Bagasse Pellets (Feed / Biomass)",
      collectionId: "col-animal-feed",
      origin: "Tây Ninh & Đồng Nai, Việt Nam",
      packagingSpec: "Bao Jumbo 700–800kg hoặc Bao PP 25kg/50kg",
      moq: "24 MT (1 x 40ft HC)",
      priceLabel: "FOB Cát Lái — Hợp đồng năm",
      imageUrl: "/images/prod-animal-feed.jpg",
      description:
        "Viên nén bã mía đường kính 6–8mm ép áp lực cao, không phụ gia hóa học, giàu chất xơ thô phục vụ nguyên liệu thức ăn gia súc (bò sữa, dê) tại Hàn Quốc, Nhật Bản & Trung Đông.",
      descriptionEn:
        "High-density 6–8mm compressed sugarcane bagasse pellets, 100% additive-free roughage feed and eco-biomass exported to Korea, Japan & GCC livestock farms.",
      featured: false,
      specs: {
        moisture: "Max 12.0%",
        shelfLife: "18 tháng / months",
        hsCode: "2303.20",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-bagasse-silage",
      name: "Bã Mía Ủ Chua & Vỏ Đậu Nành Chăn Nuôi (Bagasse Silage)",
      nameEn: "Fermented Sugarcane Bagasse Silage & Agro Feed",
      collectionId: "col-animal-feed",
      origin: "Đồng bằng Sông Cửu Long, Việt Nam",
      packagingSpec: "Bao Jumbo lót PE kín khí 500–600kg",
      moq: "22 MT (1 x 40ft HC)",
      priceLabel: "FOB / CIF — Báo giá theo sản lượng",
      imageUrl: "/images/prod-animal-feed.jpg",
      description:
        "Bã mía tươi lên men tự nhiên kết hợp phụ phẩm nông nghiệp giàu dinh dưỡng, độ pH chuẩn 3.8–4.2 giúp tăng khả năng tiêu hóa cho đàn gia súc nhai lại.",
      descriptionEn:
        "Naturally fermented sugarcane bagasse silage (pH 3.8–4.2) sealed in airtight jumbo liners for optimal digestibility in dairy and beef cattle operations.",
      featured: false,
      specs: {
        moisture: "55% – 62%",
        shelfLife: "12 tháng / months",
        hsCode: "2308.00",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-fish-meal",
      name: "Bột Cá Biển Độ Đạm Cao 60% – 65% (Marine Fish Meal)",
      nameEn: "High-Protein Marine Fish Meal (60% – 65% Protein)",
      collectionId: "col-animal-feed",
      origin: "Kiên Giang & Bà Rịa - Vũng Tàu, Việt Nam",
      packagingSpec: "Bao PP 50kg / Bao Jumbo 1 MT",
      moq: "20 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Kèm COA & Kiểm dịch",
      imageUrl: "/images/prod-animal-feed.jpg",
      description:
        "Bột cá biển sấy hơi nước (Steam Dried) hàm lượng đạm thô 60–65%, TVN thấp, không nhiễm Salmonella, chuyên dùng sản xuất thức ăn thủy sản và gia súc chất lượng cao.",
      descriptionEn:
        "Steam-dried marine fish meal (60–65% crude protein, low TVN, Salmonella-free) with full veterinary health certificates for aquafeed and livestock mills.",
      featured: false,
      specs: {
        moisture: "Max 10.0%",
        shelfLife: "12 tháng / months",
        hsCode: "2301.20",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 7. SEAWEED & DRIED SEAFOOD
    {
      id: "prod-sea-grapes",
      name: "Rong Nho Tách Nước Xuất Khẩu (Dehydrated Sea Grapes)",
      nameEn: "Dehydrated Sea Grapes (Umibudo / Green Caviar)",
      collectionId: "col-seaweed-seafood",
      origin: "Khánh Hòa (Nha Trang), Việt Nam",
      packagingSpec: "Hộp OEM 100g (5 gói x 20g) hoặc Bulk 5kg/Thùng",
      moq: "500 kg (Air / Sea Reefer)",
      priceLabel: "FOB / Air CIF — Hỗ trợ OEM",
      imageUrl: "/images/prod-seaweed.jpg",
      description:
        "Rong nho biển Khánh Hòa tách nước ly tâm công nghệ Nhật Bản, ngâm nước nở giòn tươi trong 3 phút, đạt chuẩn HACCP, FDA & Halal xuất khẩu Mỹ, Nhật, EU.",
      descriptionEn:
        "Japanese-tech dehydrated Nha Trang sea grapes (Umibudo) that rehydrate in 3 minutes into crisp green caviar, HACCP, FDA & Halal certified.",
      featured: false,
      specs: {
        moisture: "Salted Dehydrated",
        shelfLife: "12 tháng / months",
        hsCode: "1212.21",
        portOfLoading: "Cat Lai / Tan Son Nhat Air",
      },
    },
    {
      id: "prod-dried-seaweed",
      name: "Rong Biển Khô & Bột Rong Biển (Cottonii / Sargassum)",
      nameEn: "Dried Seaweed & Seaweed Powder (Food & Industrial)",
      collectionId: "col-seaweed-seafood",
      origin: "Ninh Thuận & Khánh Hòa, Việt Nam",
      packagingSpec: "Bao ép kiện 50kg / Bao PP 25kg (Bột)",
      moq: "10 MT (1 x 20ft FCL)",
      priceLabel: "FOB Cát Lái — Báo giá theo cấp độ",
      imageUrl: "/images/prod-seaweed.jpg",
      description:
        "Rong sụn khô (Eucheuma Cottonii), rong mơ (Sargassum) phơi sạch tạp chất thấp (< 3%) phục vụ chiết xuất Carrageenan, thực phẩm và phân bón hữu cơ sinh học.",
      descriptionEn:
        "Clean sun-dried Cottonii & Sargassum seaweed (< 3% impurities) and milled seaweed powder for carrageenan extraction, food, and organic bio-fertilizers.",
      featured: false,
      specs: {
        moisture: "Max 18% – 30%",
        shelfLife: "24 tháng / months",
        hsCode: "1212.29",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-dried-seafood",
      name: "Tôm Khô & Cá Cơm Khô Xuất Khẩu (Export Dried Seafood)",
      nameEn: "Sun-Dried Shrimp & Whole Dried Anchovies",
      collectionId: "col-seaweed-seafood",
      origin: "Cà Mau & Phú Quốc, Việt Nam",
      packagingSpec: "Hút chân không 500g / 1kg — Thùng 10kg",
      moq: "1 MT (Air / Reefer LCL)",
      priceLabel: "FOB / Air CIF — Kèm Health Cert",
      imageUrl: "/images/prod-seaweed.jpg",
      description:
        "Tôm đất khô Cà Mau và cá cơm trắng sấy sạch vị ngọt tự nhiên, không phẩm màu, đóng gói hút chân không đạt tiêu chuẩn siêu thị Châu Á tại Mỹ, Úc, Canada.",
      descriptionEn:
        "Natural sun-dried Ca Mau shrimp and whole white anchovies, no artificial coloring, vacuum-sealed for international Asian supermarket chains.",
      featured: false,
      specs: {
        moisture: "Max 18.0%",
        shelfLife: "12 tháng / months",
        hsCode: "0306.95",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },

    // 8. NATURAL PET PRODUCTS
    {
      id: "prod-coffee-wood-chew",
      name: "Thanh Gỗ Cà Phê Gặm Tự Nhiên Cho Chó (Coffee Wood Dog Chew)",
      nameEn: "100% Natural Coffee Wood Dog Chew Sticks (XS – XL)",
      collectionId: "col-pet-products",
      origin: "Tây Nguyên, Việt Nam",
      packagingSpec: "Thùng carton 10kg / 15kg (Gắn tem treo Private Label)",
      moq: "2,000 Thanh (Đủ size XS, S, M, L, XL)",
      priceLabel: "FOB Cát Lái — Best-Seller EU/US",
      imageUrl: "/images/prod-pet-chew.jpg",
      description:
        "Thanh gặm 100% từ cành cây cà phê già thu hoạch bền vững, sấy khô, chà nhám mịn không dằm sắc, không caffeine, giúp làm sạch răng và giảm stress cho chó. Rất được ưa chuộng tại Đức, Anh & Mỹ.",
      descriptionEn:
        "Sustainably harvested, kiln-dried, smooth-sanded 100% coffee wood dog chews (zero caffeine, splinter-safe), supporting dental hygiene. Top export item to Germany, UK & US.",
      featured: false,
      specs: {
        moisture: "Max 12.0%",
        shelfLife: "36 tháng / months",
        hsCode: "4421.99",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-sugarcane-pet-chew",
      name: "Thanh Mía Sấy & Gỗ Quế Gặm Tự Nhiên Cho Thú Cưng",
      nameEn: "Dried Sugarcane Sticks & Cinnamon Wood Pet Chews",
      collectionId: "col-pet-products",
      origin: "Việt Nam",
      packagingSpec: "Túi kraft / Thùng carton xuất khẩu 10kg (OEM)",
      moq: "1,000 Gói / 500 kg",
      priceLabel: "FOB Cát Lái — Nhận gia công OEM",
      imageUrl: "/images/prod-pet-chew.jpg",
      description:
        "Đồ chơi gặm mài răng hoàn toàn tự nhiên từ thanh mía sấy khô và gỗ quế thơm dịu cho chó, thỏ, chuột hamster và thú cưng nhỏ — không chất bảo quản.",
      descriptionEn:
        "All-natural dried sugarcane sticks and aromatic cinnamon wood chews for dogs and small pets (rabbits, hamsters), zero synthetic additives.",
      featured: false,
      specs: {
        moisture: "Max 11.0%",
        shelfLife: "24 tháng / months",
        hsCode: "1212.93",
        portOfLoading: "Cat Lai Port, HCMC",
      },
    },
    {
      id: "prod-coco-pet-mat",
      name: "Bóng Xơ Dừa & Thảm Lót Xơ Dừa Cho Bò Sát / Thú Cưng",
      nameEn: "Natural Coco Fiber Chew Balls & Reptile Terrarium Mats",
      collectionId: "col-pet-products",
      origin: "Bến Tre, Việt Nam",
      packagingSpec: "Đóng gói theo bộ / Thùng carton 5 lớp xuất khẩu",
      moq: "1,000 Sản phẩm",
      priceLabel: "FOB Cát Lái — Báo giá theo kích thước",
      imageUrl: "/images/prod-pet-chew.jpg",
      description:
        "Bóng dây xơ dừa bện chặt kết hợp gỗ cà phê cho chó gặm và thảm lót chuồng 100% xơ dừa ép latex tự nhiên thoáng khí cho bò sát, chim cảnh và thú nhỏ.",
      descriptionEn:
        "Hand-braided coconut coir fiber chew balls and breathable 100% natural coco-fiber reptile terrarium liners, biodegradable and pet-safe.",
      featured: false,
      specs: {
        moisture: "Max 14.0%",
        shelfLife: "36 tháng / months",
        hsCode: "5305.00",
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
      companyName: "Nordic Spice & Roast AB",
      email: "procurement@nordicspice.se",
      phone: "+46 8 555 0192",
      destinationPort: "Port of Gothenburg, Sweden",
      incoterms: "CIF",
      message:
        "Looking for 1x20ft Robusta Grade 1 with full EUDR polygon files and 5 MT Black Pepper 550g/l steam-sterilized. Please include SGS inspection cost.",
      items: [
        {
          productId: "prod-robusta-g1",
          productName: "Robusta Grade 1 Screen 18 Green Coffee (EUDR)",
          quantity: "19.2 MT (1 x 20ft FCL)",
          moq: "19.2 MT (1 x 20ft FCL)",
        },
        {
          productId: "prod-black-pepper",
          productName: "Vietnamese Black Pepper 550g/l ASTA Clean",
          quantity: "5 MT",
          moq: "5 MT (LCL / 20ft FCL)",
        },
      ],
    },
    {
      id: "RFQ-2026-081",
      createdAt: "2026-12-01T14:40:00Z",
      status: "Quoted",
      buyerName: "Markus Weber",
      companyName: "Alpen Natural Pet GmbH",
      email: "m.weber@alpenpet.de",
      phone: "+49 89 5550 8821",
      destinationPort: "Port of Hamburg, Germany",
      incoterms: "FOB",
      message:
        "Requesting FOB quote for 5,000 pcs Coffee Wood Dog Chew (sizes S/M/L) with custom hang-tag and 2,000 Coconut Shell Bowls.",
      items: [
        {
          productId: "prod-coffee-wood-chew",
          productName: "100% Natural Coffee Wood Dog Chew Sticks (XS – XL)",
          quantity: "5,000 pcs (S/M/L)",
          moq: "2,000 Thanh (Đủ size XS, S, M, L, XL)",
        },
        {
          productId: "prod-coconut-bowls",
          productName: "Handcrafted Polished Coconut Shell Bowls & Spoons",
          quantity: "2,000 sets",
          moq: "1,000 Bộ (Hỗ trợ khắc Laser Logo)",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Sample multi-image galleries per collection (editable per product in /admin)
// ---------------------------------------------------------------------------
const COLLECTION_GALLERIES: Record<string, string[]> = {
  "col-coconut": ["/images/prod-handicraft.jpg", "/images/hero-agri.jpg"],
  "col-fruits-nuts": ["/images/prod-cashew.jpg", "/images/prod-dried-fruit.jpg", "/images/hero-agri.jpg"],
  "col-spices-coffee": ["/images/prod-pepper.jpg", "/images/prod-cinnamon.jpg", "/images/prod-coffee.jpg", "/images/hero-agri.jpg"],
  "col-handicrafts": ["/images/prod-coconut.jpg", "/images/prod-handicraft.jpg"],
  "col-organic-grains": ["/images/prod-rice.jpg", "/images/hero-agri.jpg"],
  "col-animal-feed": ["/images/prod-animal-feed.jpg", "/images/hero-agri.jpg"],
  "col-seaweed-seafood": ["/images/prod-seaweed.jpg", "/images/hero-agri.jpg"],
  "col-pet-products": ["/images/prod-pet-chew.jpg", "/images/prod-coconut.jpg"],
};

const LONG_FORM_APPENDIX_VI =
  "\n\nQuy trình sản xuất được giám sát bởi đội ngũ QC tại nhà máy theo tiêu chuẩn ISO 22000 & HACCP. Mỗi lô hàng đều được lấy mẫu lưu, kiểm tra cảm quan, độ ẩm và các chỉ tiêu vi sinh trước khi đóng container.\n\nSI IMPORT & EXPORT hỗ trợ gửi mẫu thử miễn phí, tùy chỉnh quy cách đóng gói theo yêu cầu thị trường đích và cung cấp đầy đủ bộ chứng từ xuất khẩu (C/O, Phytosanitary, Fumigation, COA).";
const LONG_FORM_APPENDIX_EN =
  "\n\nProduction is supervised by our in-house QC team under ISO 22000 & HACCP. Every lot is retained-sampled and checked for sensory quality, moisture, and microbiology before container stuffing.\n\nSI IMPORT & EXPORT provides complimentary samples, destination-specific packaging, and a complete export document set (C/O, Phytosanitary, Fumigation, COA).";

DEFAULT_SITE_CONFIG.products = DEFAULT_SITE_CONFIG.products.map((p) => ({
  ...p,
  gallery: (COLLECTION_GALLERIES[p.collectionId] ?? []).filter((url) => url !== p.imageUrl),
  description: p.description + LONG_FORM_APPENDIX_VI,
  descriptionEn: p.descriptionEn ? p.descriptionEn + LONG_FORM_APPENDIX_EN : p.descriptionEn,
}));
