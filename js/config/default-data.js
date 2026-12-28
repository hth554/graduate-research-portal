// js/config/default-data.js
// 离线兜底数据：与 GitHub 远端 data/*.json 保持一致
// 仅在「无缓存 且 GitHub 拉取失败」时展示，正常以远端数据为准

export const DEFAULT_PROJECTS = [
    {
        "id": 1,
        "title": "人工智能驱动的 GEMS 模型部署、验证与应用",
        "category": "ai_model",
        "description": "本课题聚焦人工智能大模型与 GEMS 模型的融合应用，以海南区域为核心研究场景，围绕海洋动力、森林生态两大领域，构建 “模型运行 - AI 部署 - 数据同化 - 实地验证” 的全流程技术体系。",
        "advisor": "刘曙光教授",
        "status": "进行中",
        "statusType": "in-progress",
        "student": "1",
        "image": "https://s41.ax1x.com/2025/12/29/pZtP2RA.png",
        "createdAt": "2025-12-25",
        "updatedAt": "2025-12-29"
    },
    {
        "title": "广西桉树人工林碳汇时空格局及动态生命周期评估",
        "category": "eco_process",
        "description": "本研究聚焦广西高碳汇树种桉树的生物量时空异质性、全碳库过程模拟及木质林产品价值链净碳效益，旨在揭示桉树人工林生物量积累时空异质性及其驱动机制、建立适用于短轮伐期桉树林的碳收支模拟方法体系、量化全生命周期视角下“经营投入—固碳效益”的权衡关系。",
        "advisor": "刘曙光",
        "statusType": "in-progress",
        "status": "进行中",
        "image": "https://img.cdn1.vip/i/69e4aaaa7f2fa_1776593578.webp",
        "id": 2,
        "createdAt": "2026-04-19",
        "updatedAt": "2026-04-19"
    },
    {
        "title": "城市化对土壤微生物功能多样性及生态系统多功能性的影响机制",
        "category": "urban_ecology",
        "description": "城市化对土壤微生物功能多样性及生态系统多功能性的影响机制",
        "advisor": "刘曙光教授",
        "statusType": "in-progress",
        "status": "进行中",
        "image": "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500",
        "id": 3,
        "createdAt": "2026-04-19",
        "updatedAt": "2026-04-19"
    },
    {
        "title": "生态系统水分利用效率对城市化的响应",
        "category": "urban_ecology",
        "description": "生态系统水分利用效率对城市化的响应",
        "advisor": "赵淑清",
        "statusType": "in-progress",
        "status": "进行中",
        "image": "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500",
        "id": 4,
        "createdAt": "2026-04-19",
        "updatedAt": "2026-04-19"
    },
    {
        "title": "数字校园",
        "category": "urban_ecology",
        "description": "海南大学坐落于海南自贸港核心区域，其校园生态建设不仅关乎自身的可持续发展，更承载着为全国热带地区生态研究提供样本的使命。数字校园清晰揭示校园“哪里种了什么树”以及“这些树的生物量分布规律”，为生态效益评估、碳汇计算和绿化规划提供直观的空间量化依据。",
        "advisor": "赵淑清",
        "statusType": "preparation",
        "status": "筹备中",
        "image": "https://img.cdn1.vip/i/6a13e0510d8ac_1779687505.webp",
        "id": 5,
        "createdAt": "2026-05-25",
        "updatedAt": "2026-05-25"
    }
];

export const DEFAULT_ADVISORS = [
    {
        "id": 2,
        "name": "刘曙光",
        "title": "教授，硕士/博士生导师",
        "field": "碳循环、水循环、生态系统功能和服务",
        "bio": "国家海外引进高级人才、中组部'千人计划'入选者，与中科院合作证实成熟森林土壤可累积碳，推翻经典理论，成果发表于<<SCIENCE>>并入选'中国科学10大进展';研发GEMS生物地球化学循环模型、SkyCenterESM生态系统服务核算模型，主导完成美国全域生态系统固碳与减排潜力评估。",
        "avatar": "https://s41.ax1x.com/2025/12/14/pZMqFfI.png",
        "email": "zhaosq@example.com",
        "website": "https://ecology.hainanu.edu.cn/info/1121/5440.htm",
        "createdAt": "2022-02-15",
        "updatedAt": "2025-12-24T03:17:00.137Z",
        "isDefault": true
    },
    {
        "id": 3,
        "name": "赵淑清",
        "title": "教授，硕士/博士生导师",
        "field": "城市生态学",
        "bio": "创新性建立了城市化对植被生长影响的理论与定量方法，在PNAS发文证实城市环境对植被生长的普遍促进作用，该成果被学界广泛验证应用;提出解释城市化生物多样性梯度的'热促进和胁迫平衡假说'，构建了我国城市生态系统有机碳储量评估体系，还搭建了北京城乡生态梯度长期研究平台(BES)。",
        "avatar": "https://s41.ax1x.com/2025/12/14/pZMqApt.png",
        "email": "wangjing@example.com",
        "website": "https://ecology.hainanu.edu.cn/info/1121/5450.htm",
        "createdAt": "2021-11-20",
        "updatedAt": "2025-12-24T03:17:17.068Z",
        "isDefault": true
    },
    {
        "id": 4,
        "name": "周德成",
        "title": "副教授，硕士/博士生导师",
        "field": "城市气象与生态",
        "bio": "海南大学生态学院副教授，曾赴美国地质调查局、农业部林务局等机构任高级访问学者。其核心研究方向为城市气象与生态、全球变化遥感及生态系统模拟，尤聚焦快速城市化热环境效应，目前主持国家自然科学基金面上项目等多项课题。",
        "avatar": "https://s41.ax1x.com/2025/12/14/pZMqn0g.png",
        "email": "zhaowei@example.com",
        "website": "https://example.com/zhaowei",
        "createdAt": "2022-03-05",
        "updatedAt": "2025-12-23T18:30:50.817Z",
        "isDefault": true
    },
    {
        "name": "郑艺",
        "title": "副教授，硕士/博士生导师",
        "field": "植被生产力估算模型、作物制图与产量估算、森林变化的气候效应",
        "bio": "郑艺现任海南大学生态学院副研究员，硕士毕业于中科院遥感与数字地球研究所，博士毕业于中山大学，后在中山大学及法国国家农业食品与环境研究院完成博士后研究，主要研究方向包括植被生产力估算模型、作物制图与产量估算、森林变化的气候效应等，在 Science Advances、ESSD、AFM 等期刊发表论文 20 多篇，其自主研发改进的 EC-LUE 模型所生产的全球长时间序列植被生产力产品获国内外同行认可多次服务于科技部相关年度报告并支撑多篇 Science、Nature 及其子刊的研究。",
        "avatar": "https://s41.ax1x.com/2025/12/29/pZt9sOK.jpg",
        "email": "liusg@example.com",
        "website": "https://example.com/liusg",
        "createdAt": "2025-12-23T18:00:08.490Z",
        "updatedAt": "2025-12-24T03:17:33.391Z",
        "id": 5
    },
    {
        "id": 6,
        "name": "晏颖杰",
        "title": "副研究员",
        "field": "区域与全球生态学、全球变化生态学",
        "bio": "2019年获中国林科院-国际竹藤中心硕士学位，2023年获中国科学院地理科学与资源研究所生态学博士学位；曾在北京林业大学草业与草原学院任讲师，2026年起任海南大学生态学院副研究员。主要利用多尺度联网观测、遥感与全球数据库整合，研究碳氮水循环及生物多样性、气候、土壤的协同调控，关注气候变暖与人类活动对生态系统稳定性、植物-土壤-微生物互作及碳汇可持续性的影响。近5年以第一作者在 Communications Earth & Environment、Global Change Biology、Journal of Ecology、Functional Ecology、Geoderma 等期刊发表论文9篇；主持国家自然科学基金青年项目、中国博士后科学基金面上资助及国家资助博士后研究人员计划（C档）。",
        "avatar": "https://ecology.hainanu.edu.cn/__local/A/86/9F/656C3A8F7540BB6829C155ACB17_8BBAF2DC_DD83.png",
        "email": "",
        "website": "https://ecology.hainanu.edu.cn/info/1102/12920.htm",
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "id": 7,
        "name": "杨璐",
        "title": "副研究员",
        "field": "全球变化与植被生态、森林景观格局演变及其生态效应、城市生态与生物多样性、生态环境遥感监测与应用",
        "bio": "2019年获北京师范大学硕士学位，2023年获北京大学城市与环境学院博士学位，2023-2026年在北京大学完成博士后研究，2026年起任海南大学生态学院副研究员。研究方向为全球变化与植被生态、森林景观格局演变及其生态效应、城市生态与生物多样性、生态环境遥感监测与应用。以第一作者在 Global Change Biology、Science of the Total Environment 等期刊发表多篇SCI论文，其中2025年关于积雪融化与植被春季物候的研究曾被 Nature Research Highlights 报道；主持博士后创新人才支持计划（C档）与中国博士后科学基金面上项目，并参与多项国家重点研发计划及国家自然科学基金项目。",
        "avatar": "",
        "email": "lu.yang@hainanu.edu.cn",
        "website": "https://ecology.hainanu.edu.cn/info/1102/12930.htm",
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    }
];

export const DEFAULT_STUDENTS = [
    {
        "id": 1,
        "name": "张鹏",
        "degree": "博士后",
        "field": "城市生态",
        "supervisor": "赵淑清教授",
        "research": "城市森林，城市土壤",
        "avatar": "https://s41.ax1x.com/2025/12/24/pZGt2qO.jpg",
        "email": "liming@example.com",
        "github": "https://github.com/liming",
        "createdAt": "2022-09-01",
        "updatedAt": "2025-12-24T03:25:18.475Z",
        "isDefault": true
    }
];

export const DEFAULT_PUBLICATIONS = [
    {
        "type": "期刊论文",
        "title": "Global impacts of transportation infrastructure on forest degradation and loss",
        "authors": "Decheng Zhou, Jingfeng Xiao, Shuguang Liu, Lin Huang, Liangxia Zhang, Jiangwen Fan, Shuqing Zhao",
        "venue": "Nature Communications",
        "abstract": "Transportation networks threaten global forests, but prior assessments have been regional or limited to single metrics (e.g., forest cover). Here, we present a global analysis of multidimensional road effects on forests, using high-resolution remote sensing data and a Grid-wise Environmental Matching for Background Reference (GEM-BR) strategy. We detect 18.6% lower forest cover, 2.7 m shorter canopy height, 52.2 gC m-2 yr-1 reduced net primary productivity, and 23.0 patches per km2 higher fragmentation within 1 km of roads compared to reference areas. Impacts extend up to 5 km with a clear distance decay effect, totaling 4.26 million km2 of forest loss—equivalent to 10.7% of the 2020 global forest extent. The Global South (tropics accounting for 54.8%) faces severe, worsening degradation (2000–2020), while the Global North shows milder impacts, with partial recovery. Critically, 89% of grid cells exhibit conflicting long-term trends across metrics, highlighting the inadequacy of cover-only assessments. We further find that road-linked degradation is tightly coupled with local human activity, and that global protected areas have insufficient capacity to curb ongoing degradation. Differences in impacts among regions suggest that road-linked forest degradation is tied to governance choices—urging integrated transport-forest planning to balance development and conservation.",
        "doi": "10.1038/s41467-026-69150-4",
        "link": "https://www.nature.com/articles/s41467-026-69150-4",
        "id": 1,
        "createdAt": "2026-04-19",
        "updatedAt": "2026-04-19"
    },
    {
        "type": "期刊论文",
        "title": "Urbanization reshapes soil microbial diversity: Regime shifts from resource limitation to environmental stress",
        "authors": "Chen Dai, Shuqing Zhao, Peng Zhang, Zhi Cao, Shuguang Liu",
        "venue": "Cities, 175, 107241 (2026)",
        "abstract": "The urban soil microbiome is a pivotal yet enigmatic component of terrestrial ecosystems, particularly in the tropics, global hotspots of both urbanization and biodiversity. Here we conducted dense field measurements, integrating 16S rRNA sequencing and physicochemical analyses to evaluate soil microbial responses along the impervious surface gradient in a tropical city (Haikou, China). We found that microbial biomass carbon, nitrogen, and phosphorus, along with key carbon- and phosphorus- acquiring enzyme activities, declined significantly with increasing urbanization intensity. In contrast, microbial α-diversity followed a pronounced unimodal relationship with urbanization intensity, peaking at approximately 50% Impervious Surface Area. Beyond this threshold, increasing urbanization led to significant biotic homogenization and a marked simplification of microbial co-occurrence networks, indicating erosion of ecological complexity and potential ecosystem resilience. Partial Least Squares Structural Equation Modeling further revealed a distinct divergence in the mechanisms governing microbial communities above and below the ecological threshold. Urbanization effects shifted from indirect promotion of microbial biomass and indirect suppression of diversity at low levels to a direct suppressive effect on diversity beyond the critical threshold. These findings demonstrate a threshold-dependent shift from indirect soil nutrients mediated facilitation to direct urbanization-driven suppression of microbial diversity. These findings may provide a conceptual basis for differentiated management strategies across urbanization gradients in tropical ecosystems.",
        "doi": "10.1016/j.cities.2026.107241",
        "link": "https://doi.org/10.1016/j.cities.2026.107241",
        "id": 2,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    },
    {
        "type": "期刊论文",
        "title": "A decadal urban ecological observations from China: Urban forest environmental change and implications",
        "authors": "Shuqing Zhao, Decheng Zhou, Chen Yang, Lu Yang, Pengke Shen, Zhiyu Xu, Zhengrong Liu, Miao Huang, Wenping Yuan, Shuguang Liu",
        "venue": "Science of The Total Environment",
        "abstract": "Long-term ecological observations are invaluable for studying ecological processes, surprises, and effects. They are equally, if not more, crucial for understanding the science and implications of rapidly urbanizing cities, yet they remain surprisingly rare. Here we establish a long-term ecological observatory network consisting of six forest sites along the urban-rural gradient in Beijing, China (BEON), and present a decade-long analysis of nine environmental indicators from 2013 to 2023. Urbanization imprints a distinct, heterogeneous signature: multi-year means of key factors vary markedly over short distances, including CO₂ (405.3-536.5 ppm), O₃ (24.4-31.8 μg m⁻³), wind speed (0.05-0.19 m s⁻¹), air temperature (13.1-15.9 °C), soil temperature (12.2-16.8 °C), air humidity (50-55%), and soil moisture (20-28%). While urban core sites generally exhibit higher CO₂, O₃, temperatures, and soil moisture (with lower humidity and wind speeds), site-specific traits (e.g., vegetation, topography, human activity) drive significant deviations from physical urban-rural gradients. Temporally, consistent diurnal and intra-annual cycles coexist with inconsistent inter-annual trends, and special periods (e.g., Chinese New Year, 2014 APEC Summit) reveal context-dependent shifts—CO₂/temperature declines and O₃ increases. These findings underscore urbanization's profound, heterogeneous impacts on forest microenvironment and validate the necessity of long-term urban ecological networks.",
        "doi": "10.1016/j.scitotenv.2025.180590",
        "link": "https://doi.org/10.1016/j.scitotenv.2025.180590",
        "id": 3,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    },
    {
        "type": "期刊论文",
        "title": "Biodiversity–carbon relationships diverge in forests dominated by different species within the same plant functional type",
        "authors": "Chen Wang, Yu Zhu, Shuguang Liu",
        "venue": "Journal of Ecology, 114, e70337 (2026)",
        "abstract": "1. Theoretical and experimental evidence suggests that tree biodiversity enhances forest ecosystem functioning. However, whether these relationships hold within forest types dominated by different species of the same plant functional type remains unclear. 2. We analysed 772 plots in subtropical China, contrasting high- and low-carbon-sequestration plantations of Cunninghamia lanceolata and Pinus massoniana along a chronosequence, to explore causal links among above-ground carbon storage (AGC), biodiversity, stand structure and environmental factors. 3. We found that the effects of biodiversity on AGC varied across forest types. Specifically, species diversity and functional diversity enhanced AGC in high-carbon-sequestration C. lanceolata plantations, whereas species and functional diversity of co-occurring broadleaf species had negative effects. In high-carbon-sequestration P. massoniana plantations, phylogenetic diversity and diameter at breast height (DBH) variation positively influenced AGC, outweighing the negative effects of species diversity. Low-carbon-sequestration plantations exhibited weak or non-significant biodiversity–AGC relationships. Additionally, soil attributes directly reduced AGC in low-carbon-sequestration C. lanceolata plantations, indicating nutrient limitations under intensive management. 4. Synthesis. We demonstrate that biodiversity–ecosystem functioning relationships diverge among forest types dominated by different species within the same plant functional type and that biodiversity effects on AGC vary across these plantations. In soil-limited conifer plantations (C. lanceolata), increasing species diversity enhances AGC, whereas in light-demanding conifer plantations (P. massoniana), phylogenetic diversity and DBH variation, capturing species similarity and niche occupancy, better explain AGC than species or functional diversity. We advocate for tailored management strategies that consider dominant tree species identity to optimise biodiversity and carbon sequestration.",
        "doi": "10.1111/1365-2745.70337",
        "link": "https://doi.org/10.1111/1365-2745.70337",
        "id": 4,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    },
    {
        "type": "期刊论文",
        "title": "Tree size-dependent effects of tree diversity on aboveground biomass during development in subtropical coniferous forests",
        "authors": "Yu Zhu, Chen Wang, Jiajia Wang, Quanlin Li, Liangjun Zhu, Meifang Zhao, Fei Gao, Zhao Wang, Shuguang Liu",
        "venue": "Carbon Balance and Management, 21, 36 (2026)",
        "abstract": "The biodiversity and ecosystem functioning (BEF) relationships can offer insights for management of forest plantations. Most evidences on BEF relationships from field observations and experiments focus on short-term (≤ 50 years) forest development. However, how tree diversity and aboveground biomass co-evolve during long-term development remain poorly understood. Addressing this knowledge gap can improve the diversity-based management for long-term forest carbon sequestration. We employed a process-based Ecosystem Demography model (ED-2.2) to simulate three categories of forest attributes over approximately one century (2004–2100) in subtropical coniferous forests in China. These included: (1) three plant functional type (PFT) diversity metrics (Simpson, Shannon-Wiener, and Pielou evenness metrics); (2) three structural diversity metrics for DBH [standard deviation (SD), coefficient of variation (CV), and Gini coefficient (Gini)]; as well as (3) aboveground biomass stock (AGBS) and production (AGBP). The modeling results were evaluated using observations from forest inventory. The results showed that (1) PFT diversity (particularly Simpson's and Shannon-Wiener diversity) and structural diversity (notably the SD and Gini for DBH) generally exhibited approximately U-shaped and hump-shaped trajectories, respectively. AGBS increased gradually before slightly declining, while AGBP rose rapidly then entered gradual decline. Notably, seasonal warming and precipitation stress may lead to severe tree mortality, potentially altering long-term trajectories of tree diversity and AGBS/AGBP in subtropical coniferous forests. The BEF relationships generally strengthened over time during approximately one century. Among the six tree diversity metrics, SD (95%) and Gini (79%) for DBH demonstrated the highest proportion of significant BEF relationships across years. (2) The stand density and mean tree size relationships generally followed the Yoda's power law (∼1.44 vs. ∼1.50). The significant effects of stand density on BEF relationships were predominantly negative and concentrated in the first half period of simulation. In contrast, the significant effects of mean tree size on BEF relationships were primarily positive, especially in the first half period. Mean tree size emerged as a stronger driver of BEF relationships than stand density, with significant effects detected in 67% vs. 56% of cases, respectively. To some extent, mean tree size and stand density modulated the long-term BEF relationships. This study provides insights on how tree diversity and aboveground biomass co-evolve during forest succession using modelling evidence, highlighting the importance of tree size-dependent processes in shaping BEF relationships during forest development.",
        "doi": "10.1186/s13021-025-00388-z",
        "link": "https://doi.org/10.1186/s13021-025-00388-z",
        "id": 5,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    },
    {
        "type": "期刊论文",
        "title": "Comparison of multiple satellite-derived products for assessing vegetation productivity and evapotranspiration in Nepal: Toward understanding carbon and water coupling in a mountainous region",
        "authors": "Jiaxin Song, Decheng Zhou, Lu Hao, Jingfeng Xiao, Xing Li, Liangxia Zhang, Ge Sun",
        "venue": "Forest Ecosystems, 15, 100423 (2026)",
        "abstract": "Mountain ecosystems are highly sensitive to climate change, as they regulate carbon–water dynamics that underpin critical ecosystem services. Satellite remote sensing serves as a powerful tool for large-scale monitoring in mountainous regions where ground-based measurements are scarce. However, it remains unclear how satellite-derived gross primary productivity (GPP) and evapotranspiration (ET) vary with elevation and the magnitude of discrepancies across different datasets. This case study focuses on Nepal to systematically investigate the spatiotemporal consistency of six GPP products (EC-LUE, GOSIF, MODIS, MuSyQ, PML_v2, and VPM) and three ET products (ETMonitor, MODIS, and PML_v2) during 2001–2016, with validation against eddy covariance flux measurements. Our results indicate that no single dataset outperforms others across all elevational gradients. Based on the relatively superior datasets (VPM for GPP and PML_v2 for ET), we reveal a strong elevation dependence of GPP, ET, and water use efficiency (WUE = GPP/ET): The highest multi-year mean values are observed in lowland regions (<200 m), and the greatest interannual variability occurs in midland zones (1,000–3,000 m). Across most datasets, GPP and ET exhibit consistent upward trends, accompanied by a concurrent decline in WUE. Notably, at the pixel scale, only 11.2%, 33.3%, and 0.5% of terrestrial areas show consistent long-term trends in GPP, ET, and WUE, respectively. Such inconsistencies significantly hinder efforts to elucidate carbon–water coupling processes in mountainous ecosystems. Our findings indicate that sustained increases in vegetation productivity may exacerbate hydrological water loss in Nepal, while also underscoring the urgent need for targeted improvements to satellite-derived products.",
        "doi": "10.1016/j.fecs.2026.100423",
        "link": "https://doi.org/10.1016/j.fecs.2026.100423",
        "id": 6,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    },
    {
        "type": "期刊论文",
        "title": "Allometric above- and belowground biomass models for China's subtropical forests advance pan-tropical carbon assessments",
        "authors": "Sheng Huang, Shuguang Liu, Wenxi Tang, Yu Zhu, Shuqing Zhao",
        "venue": "Journal of Plant Ecology, 2026, rtag196",
        "abstract": "构建了中国亚热带森林地上与地下生物量异速生长模型，为泛热带区域的森林碳评估提供本土化的模型参数与方法的支撑。",
        "doi": "10.1093/jpe/rtag196",
        "link": "https://doi.org/10.1093/jpe/rtag196",
        "id": 7,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "期刊论文",
        "title": "Microbial mechanisms drive divergent soil nitrogen cycling in subtropical forests with contrasting carbon stocks",
        "authors": "Liu Zhiqiong, Liu Shuguang*, et al.",
        "venue": "Geoderma, 2026, 472: 117935",
        "abstract": "探究碳储量差异显著的亚热带森林中，微生物机制如何驱动土壤氮循环的分化。",
        "doi": "10.1016/j.geoderma.2026.117935",
        "link": "https://doi.org/10.1016/j.geoderma.2026.117935",
        "id": 8,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "期刊论文",
        "title": "Disentangling exogenous and endogenous memory in global vegetation productivity: dominant role and future strengthening of vegetation carryover effects",
        "authors": "Tang, W., Liu, S*.",
        "venue": "Carbon Balance and Management, 21, 125 (2026)",
        "abstract": "区分全球植被生产力中的外源与内源记忆效应，揭示植被滞后效应的主导作用及其未来的增强趋势。",
        "doi": "10.1186/s13021-026-00481-x",
        "link": "https://doi.org/10.1186/s13021-026-00481-x",
        "id": 9,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "期刊论文",
        "title": "Erosion-deposition dynamics shape soil microbial communities and CO₂ fluxes in a tropical island watershed",
        "authors": "Wen, X., Yang, Y., Liu, S*, Zhao, S, et al.",
        "venue": "Carbon Balance and Management",
        "abstract": "研究热带岛屿流域侵蚀-沉积动态对土壤微生物群落与 CO₂ 通量的塑造作用。",
        "doi": "10.1186/s13021-026-00531-4",
        "link": "https://doi.org/10.1186/s13021-026-00531-4",
        "id": 10,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "期刊论文",
        "title": "A deep geostatistical fusion framework for forest canopy height retrieval in complex tropical terrain",
        "authors": "Qin Z, Liu S, Zong W, et al.",
        "venue": "Agricultural and Forest Meteorology, 2026, 391: 111499",
        "abstract": "提出面向复杂热带地形的深度地统计学融合框架，用于森林冠层高度的高精度遥感反演。",
        "doi": "10.1016/j.agrformet.2026.111499",
        "link": "https://doi.org/10.1016/j.agrformet.2026.111499",
        "id": 11,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "期刊论文",
        "title": "Structural diversity amplifies the effects of functional diversity on forest carbon storage across stand development",
        "authors": "Wang, C., Jiang, T., Zhu, Y., Zhou, D., Healey, J. R., Liu, S., & Zhao, S.",
        "venue": "Global Ecology and Biogeography, 35(9), e70309 (2026)",
        "abstract": "发现结构多样性会在林分发育过程中放大功能多样性对森林碳储量的影响。",
        "doi": "10.1111/geb.70309",
        "link": "https://doi.org/10.1111/geb.70309",
        "id": 12,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "期刊论文",
        "title": "Climate driven shifts in vegetation growth carryover and structural overshoot",
        "authors": "Tang, W., Zhao, S, Liu, S*, et al.",
        "venue": "Nature Climate Change",
        "abstract": "分析气候驱动下植被生长滞后效应与结构超调的演变趋势。",
        "id": 13,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "初稿修改",
        "title": "Urban trees exhibit a shorter and stockier architecture than rural trees",
        "authors": "Sheng Huang, Lu Yang, Shuguang Liu, Shuqing Zhao",
        "venue": "PNAS",
        "abstract": "对比城市与乡村树木的构型差异，发现城市树木呈现更矮壮的建筑结构。",
        "id": 14,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Urbanization erodes water-use efficiency in tropical cities but prevalent compensation offsets the decline",
        "authors": "Yilin Hou, Shuqing Zhao, Shuguang Liu",
        "venue": "期刊待定（审稿中）",
        "abstract": "研究城市化对热带城市水分利用效率的削弱作用，以及普遍存在的补偿机制如何抵消这一下降。",
        "id": 15,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Global convergence of urban plant-soil phosphorus co-enrichment and stoichiometric imbalance",
        "authors": "Yulin Huang, Shuqing Zhao, Shuguang Liu",
        "venue": "期刊待定（审稿中）",
        "abstract": "揭示全球范围内城市植物-土壤磷共富集与化学计量失衡的趋同特征。",
        "id": 16,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "The Emerging Symptoms of Global Urban Expansion: Building Out, Building Up, and Pushing into the Margins",
        "authors": "Yulin Huang, Shuqing Zhao, Hongching Goh, Delik Hudalah, Shuguang Liu",
        "venue": "期刊待定（审稿中）",
        "abstract": "分析全球城市扩张的三种典型症状：向外扩张、向上发展并侵占边缘地带。",
        "id": 17,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Microbial mechanisms drive divergent soil nitrogen cycling in subtropical forests with contrasting carbon stocks",
        "authors": "刘志琼等",
        "venue": "Catena（审稿中）",
        "abstract": "探究碳储量差异显著的亚热带森林中，微生物机制如何驱动土壤氮循环的分化。",
        "id": 18,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Urbanization shapes wetland sulfur cycling functional potential through microbial community restructuring, not diversity loss",
        "authors": "钟萍等",
        "venue": "Cities（审稿中）",
        "abstract": "研究城市化通过微生物群落重构（而非多样性丧失）塑造湿地硫循环功能潜力。",
        "id": 19,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Urbanization suppresses methane but not CO2 emissions from wetland soils and decouples microbial taxonomic and functional diversity",
        "authors": "钟萍等",
        "venue": "Catena（审稿中）",
        "abstract": "发现城市化抑制湿地土壤甲烷排放但对 CO2 排放影响有限，并解耦微生物分类与功能多样性。",
        "id": 20,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Urban soil bacterial homogenization depends on taxon occupancy",
        "authors": "钟萍等",
        "venue": "PNAS（审稿中）",
        "abstract": "提出城市土壤细菌均质化取决于分类单元的占据状况。",
        "id": 21,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Age-dependent structure–volume relationships and spatial heterogeneity in short-rotation eucalypt plantations",
        "authors": "曹睿彬等",
        "venue": "Forest Ecology and Management（审稿中）",
        "abstract": "分析短轮伐期桉树人工林随年龄变化的结构-材积关系与空间异质性。",
        "id": 22,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Soil biodiversity pathways link tree diversity to ecosystem multifunctionality only under high forest carbon storage",
        "authors": "王琛等",
        "venue": "期刊待定（审稿中）",
        "abstract": "揭示只有在高森林碳储量条件下，土壤生物多样性路径才连接树木多样性与生态系统多功能性。",
        "id": 23,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Water limitation alters biodiversity–carbon relationships through forest structural diversity",
        "authors": "王琛等",
        "venue": "期刊待定（审稿中）",
        "abstract": "发现水分限制通过森林结构多样性改变生物多样性-碳关系。",
        "id": 24,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Global forest carbon losses from tropical cyclones reveal a major unaccounted disturbance flux",
        "authors": "买合木提江·维吉旦等",
        "venue": "Nature Communications（审稿中）",
        "abstract": "量化全球热带气旋导致的森林碳损失，指出这一长期未被充分核算的扰动碳通量。",
        "id": 25,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Radiant heat governs pedestrian thermal comfort in hot-humid neighbourhoods: Tree shading outperforms transpiration and canopy drag",
        "authors": "胡芳文等",
        "venue": "期刊待定（审稿中）",
        "abstract": "发现辐射热主导湿热社区行人热舒适，树木遮荫的作用优于蒸腾降温与冠层拖曳。",
        "id": 26,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    },
    {
        "type": "在审论文",
        "title": "Global terrestrial water-use efficiency continues to increase with diverse transitional mechanisms",
        "authors": "张翔等",
        "venue": "Nature（审稿中）",
        "abstract": "指出全球陆地水分利用效率仍在持续上升，且各地区上升的过渡机制多样。",
        "id": 27,
        "createdAt": "2026-12-28",
        "updatedAt": "2026-12-28"
    }
];

export const DEFAULT_UPDATES = [
    {
        "id": 2,
        "date": "2025-08-14",
        "title": "课题组参加国际学术会议",
        "type": "学术活动",
        "content": "课题组参加了在新加坡举办的国际大会，展示了最新的研究成果，并与国内外同行进行了深入交流。",
        "project": "",
        "projectId": null,
        "createdAt": "2023-10-08",
        "updatedAt": "2026-04-19",
        "isDefault": true
    },
    {
        "date": "2026-05-09",
        "title": "2026 全国污染生态学学术研讨会 ",
        "type": "学术活动",
        "content": "2026 全国污染生态学学术研讨会设立 \"增绿 - 低碳 - 减污\" 三位一体：陆海统筹视角下的城市与海岸带可持续发展专题，紧扣本届研讨会 \"污染生态前沿与海陆可持续发展\" 核心主题。本专题聚焦增绿固碳、低碳转型、减污协同三大关键维度，面向陆海统筹视角下城市与海岸带可持续发展的重大科学问题与技术需求，重点征集城市与海岸带绿色空间构建与碳汇提升、滨海城市低碳发展路径、陆海跨界污染协同防控、\"增绿 - 低碳 - 减污\" 耦合模型与效益评估、生态安全与韧性提升等方向的前沿成果。专题立足海南自贸港实践场景，将在海口举办，搭建多学科交叉、产学研融合的高端交流平台。",
        "project": "",
        "projectId": null,
        "id": 6,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    },
    {
        "date": "2026-05-24",
        "title": "团队两位负责人双双入选Research.com 2026年全球最佳科学家榜单",
        "type": "荣誉",
        "content": "近日，国际权威学术平台Research.com正式发布2026年度全球最佳科学家榜单。团队刘曙光教授入选生态与进化领域全球最佳科学家，全球排名1362位，中国排名32位；赵淑清教授入选环境科学领域全球最佳科学家，全球排名5194位，中国排名550位。",
        "project": "",
        "projectId": null,
        "id": 7,
        "createdAt": "2026-05-24",
        "updatedAt": "2026-05-24"
    }
];

