/**
 * Тексты страниц стран: Китай, Турция, Южная Корея.
 *
 * Чтобы добавить фотографию направления, положите файл в
 * src/assets/countries/<country>/<slug>.(jpg|jpeg|png|webp|avif).
 * Пока файла нет, на странице показывается заглушка.
 */

export type CountryId = "china" | "turkey" | "south-korea";
export type ContentLocale = "ru" | "en";

export interface CountryDirection {
	/** Имя файла фотографии без расширения (см. src/assets/countries). */
	slug: string;
	title: string;
	description: string;
}

export interface CountryPageContent {
	headline: string;
	intro: string[];
	directionsTitle: string;
	directions: CountryDirection[];
	whyTitle: string;
	why: string[];
	/** Дополнительный абзац после блока «Почему…». */
	note?: string;
	process?: {
		title: string;
		intro: string;
		lead: string;
		steps: string[];
	};
	disclaimer: string;
}

export const countryPageContent: Record<
	ContentLocale,
	Record<CountryId, CountryPageContent>
> = {
	ru: {
		china: {
			headline:
				"Лечение в Китае — современные медицинские технологии и возможности зарубежной медицины",
			intro: [
				"Китай становится одним из перспективных направлений международного медицинского туризма. Страна активно развивает высокотехнологичную медицину, научные исследования, клеточные технологии, онкологию, нейрохирургию и медицинскую реабилитацию.",
				"Крупные китайские университетские и многопрофильные госпитали располагают современным диагностическим оборудованием, специализированными медицинскими центрами и командами врачей различных профилей. Для иностранных пациентов доступны консультации специалистов, получение второго медицинского мнения, диагностические программы и лечение по индивидуальным медицинским показаниям.",
				"Особый интерес к китайской медицине связан с развитием биотехнологий, клеточной иммунотерапии, современных методов лечения онкологических заболеваний и комплексных программ восстановления после неврологических нарушений.",
			],
			directionsTitle: "В каких направлениях сильна медицина Китая?",
			directions: [
				{
					slug: "oncology-hematology",
					title: "Онкология и гематология",
					description:
						"Современная диагностика, лекарственная терапия, лучевая терапия, таргетные препараты, CAR-T и другие направления клеточной иммунотерапии. Возможность получения второго мнения профильных онкологов.",
				},
				{
					slug: "neurology-child-rehabilitation",
					title: "Неврология и детская реабилитация",
					description:
						"Реабилитационные программы при ДЦП, последствиях инсульта, черепно-мозговых травм и других неврологических нарушениях. В отдельных специализированных центрах применяются роботизированная реабилитация и комплексные восстановительные методики.",
				},
				{
					slug: "high-tech-rehabilitation",
					title: "Высокотехнологичная реабилитация",
					description:
						"Роботизированные тренажёры, экзоскелеты, аппаратные методы восстановления двигательных функций и индивидуальные программы реабилитации.",
				},
				{
					slug: "ophthalmology",
					title: "Офтальмология",
					description:
						"Комплексная диагностика зрения, обследование сетчатки и зрительного нерва, современные методы хирургического и терапевтического лечения заболеваний глаз.",
				},
				{
					slug: "traditional-chinese-medicine",
					title: "Традиционная китайская медицина",
					description:
						"Акупунктура, методы традиционной китайской медицины и интегративные программы, которые могут использоваться в качестве дополнения к основному лечению по показаниям.",
				},
			],
			whyTitle: "Почему пациенты рассматривают лечение в Китае?",
			why: [
				"Развитие собственных медицинских и биотехнологических исследований.",
				"Наличие крупных государственных университетских госпиталей и специализированных центров.",
				"Доступ к ряду современных методов диагностики и лечения.",
				"Развитие международных медицинских отделений.",
				"Возможность комплексного рассмотрения сложных клинических случаев специалистами разных профилей.",
			],
			note: "В Шанхае, Пекине и Гуанчжоу работают крупные медицинские центры, принимающие иностранных пациентов. Например, в Шанхае действует программа международного медицинского обслуживания на базе ряда государственных госпиталей.",
			disclaimer:
				"Каждый медицинский случай рассматривается индивидуально. Возможность и целесообразность лечения в Китае определяет принимающая медицинская организация после изучения документов пациента.",
		},
		turkey: {
			headline:
				"Лечение в Турции — современные клиники, хирургия и медицинская реабилитация",
			intro: [
				"Турция является одним из известных направлений международного медицинского туризма. Страна развивает сеть многопрофильных частных и государственных медицинских учреждений, оснащённых современным диагностическим и хирургическим оборудованием.",
				"Иностранные пациенты обращаются в турецкие клиники для проведения сложных хирургических операций, лечения онкологических и сердечно-сосудистых заболеваний, трансплантации органов, лечения бесплодия, офтальмологических операций и стоматологической помощи.",
				"Особенностью турецкого медицинского туризма является сочетание развитой госпитальной инфраструктуры, большого количества профильных специалистов и налаженной системы обслуживания иностранных пациентов.",
				"В крупных медицинских центрах Стамбула, Анкары, Антальи и Измира работают международные отделения, помогающие организовать обследование и лечение пациентов из других стран.",
			],
			directionsTitle: "Основные направления медицины Турции",
			directions: [
				{
					slug: "oncology",
					title: "Онкология",
					description:
						"Хирургическое лечение опухолей, химиотерапия, лучевая терапия, радиохирургия и комплексное ведение онкологических пациентов.",
				},
				{
					slug: "cardiology",
					title: "Кардиология и кардиохирургия",
					description:
						"Диагностика заболеваний сердца и сосудов, хирургические вмешательства и специализированные программы лечения сердечно-сосудистых заболеваний.",
				},
				{
					slug: "neurosurgery-orthopedics",
					title: "Нейрохирургия и ортопедия",
					description:
						"Лечение заболеваний головного и спинного мозга, хирургия позвоночника, суставов и опорно-двигательного аппарата.",
				},
				{
					slug: "reproductive-medicine",
					title: "Репродуктивная медицина",
					description:
						"Диагностика и лечение бесплодия, программы ЭКО и специализированная гинекологическая помощь.",
				},
				{
					slug: "ophthalmology",
					title: "Офтальмология",
					description:
						"Диагностика заболеваний глаз, лазерная коррекция зрения и хирургическое лечение офтальмологических заболеваний.",
				},
				{
					slug: "rehabilitation",
					title: "Реабилитация и восстановительная медицина",
					description:
						"Физиотерапия, восстановление после операций, травм и неврологических заболеваний, программы медицинской реабилитации.",
				},
			],
			whyTitle: "Почему выбирают Турцию?",
			why: [
				"Развитая инфраструктура частных и государственных госпиталей.",
				"Большой выбор многопрофильных и специализированных клиник.",
				"Опыт работы с иностранными пациентами.",
				"Возможность получить комплексное обследование и лечение в одном медицинском центре.",
				"Развитая транспортная и туристическая инфраструктура.",
				"Наличие специализированных центров трансплантации, онкологии, кардиохирургии и репродуктивной медицины.",
			],
			note: "Турецкое Министерство здравоохранения отдельно выделяет трансплантацию, онкологию, кардиохирургию, офтальмологию и ЭКО среди направлений медицинского туризма страны.",
			process: {
				title: "Организация лечения в Турции",
				intro:
					"Мы помогаем подобрать медицинское учреждение с учётом диагноза, целей обследования и рекомендаций лечащего врача.",
				lead: "В рамках сопровождения:",
				steps: [
					"Анализируем имеющиеся медицинские документы.",
					"Подбираем профильные клиники и специалистов.",
					"Направляем запросы в медицинские учреждения.",
					"Организуем получение предварительных заключений и расчёта стоимости.",
					"Помогаем с записью на обследование или лечение.",
					"Содействуем в организации проживания, трансфера и переводческого сопровождения.",
				],
			},
			disclaimer:
				"Мы помогаем организовать медицинский маршрут, а медицинские решения принимаются непосредственно лечащими специалистами выбранной клиники.",
		},
		"south-korea": {
			headline:
				"Лечение в Южной Корее — высокоточная диагностика, онкология и современные медицинские технологии",
			intro: [
				"Южная Корея занимает заметное место на международном рынке медицинского туризма благодаря высокому уровню развития медицинских технологий, современной госпитальной инфраструктуре и сильным научно-клиническим центрам.",
				"Корейские медицинские учреждения известны развитием высокоточной диагностики, онкологии, роботизированной хирургии, кардиологии, нейрохирургии и профилактической медицины.",
				"В стране работают крупные университетские госпитали, специализированные медицинские центры и клиники, принимающие пациентов из разных государств.",
				"Особое внимание уделяется комплексному обследованию, раннему выявлению заболеваний, персонализированному подходу к диагностике и использованию современных медицинских технологий.",
				"Южная Корея может быть интересна пациентам, которым необходимо получить экспертное мнение, пройти углублённую диагностику или рассмотреть возможности специализированного лечения.",
			],
			directionsTitle: "Основные направления медицины Южной Кореи",
			directions: [
				{
					slug: "oncology",
					title: "Онкология",
					description:
						"Комплексная диагностика онкологических заболеваний, хирургическое лечение, лекарственная и лучевая терапия, мультидисциплинарное рассмотрение сложных клинических случаев.",
				},
				{
					slug: "robotic-surgery",
					title: "Роботизированная хирургия",
					description:
						"Использование роботизированных хирургических систем и малоинвазивных технологий в различных направлениях хирургии при наличии соответствующих показаний.",
				},
				{
					slug: "diagnostics",
					title: "Комплексная диагностика",
					description:
						"Современные методы визуализации, лабораторные исследования, расширенные программы обследования и получение экспертного медицинского заключения.",
				},
				{
					slug: "ophthalmology",
					title: "Офтальмология",
					description:
						"Диагностика заболеваний глаз, обследование сетчатки и зрительного нерва, специализированная офтальмологическая помощь и хирургическое лечение.",
				},
				{
					slug: "cardiology-neurosurgery",
					title: "Кардиология и нейрохирургия",
					description:
						"Современная диагностика, лечение заболеваний сердца и сосудов, хирургия головного мозга и позвоночника.",
				},
				{
					slug: "preventive-checkup",
					title: "Профилактическая медицина и Check-up",
					description:
						"Комплексные программы обследования организма, оценка факторов риска и раннее выявление возможных заболеваний.",
				},
				{
					slug: "cosmetic-surgery",
					title: "Косметическая хирургия",
					description:
						"Эстетические операции лица и тела, реконструктивные вмешательства, консультации пластических хирургов и индивидуальное планирование с учётом медицинских показаний.",
				},
			],
			whyTitle: "Почему пациенты выбирают Южную Корею?",
			why: [
				"Высокотехнологичная медицинская инфраструктура.",
				"Сильные университетские и многопрофильные госпитали.",
				"Развитие роботизированной и малоинвазивной хирургии.",
				"Современные диагностические технологии.",
				"Специализированные программы профилактических обследований.",
				"Большой опыт обслуживания иностранных пациентов.",
			],
			note: "По официальной статистике Министерства здравоохранения Южной Кореи, в 2025 году медицинские услуги в стране получили около 2,01 млн иностранных пациентов из 201 страны. Это отражает масштаб международного медицинского направления страны.",
			process: {
				title: "Организация лечения в Южной Корее",
				intro:
					"Мы помогаем пациентам организовать обращение в южнокорейские медицинские учреждения:",
				lead: "",
				steps: [
					"Подбираем клинику и профильного специалиста.",
					"Подготавливаем медицинские документы для рассмотрения.",
					"Организуем запрос экспертного мнения.",
					"Получаем информацию о рекомендуемых обследованиях и возможностях лечения.",
					"Помогаем с записью, поездкой, проживанием и переводческим сопровождением.",
				],
			},
			disclaimer:
				"Каждый запрос рассматривается индивидуально с учётом медицинской истории пациента и возможностей конкретной клиники.",
		},
	},
	en: {
		china: {
			headline:
				"Treatment in China — modern medical technologies and the opportunities of international medicine",
			intro: [
				"China is becoming one of the promising destinations for international medical tourism. The country is actively developing high-tech medicine, scientific research, cell technologies, oncology, neurosurgery and medical rehabilitation.",
				"Major Chinese university and multidisciplinary hospitals have modern diagnostic equipment, specialised medical centres and teams of doctors from various fields. International patients can access specialist consultations, second medical opinions, diagnostic programmes and treatment based on individual medical indications.",
				"Particular interest in Chinese medicine is driven by advances in biotechnology, cell immunotherapy, modern cancer treatments and comprehensive recovery programmes after neurological disorders.",
			],
			directionsTitle: "Which areas is Chinese medicine strongest in?",
			directions: [
				{
					slug: "oncology-hematology",
					title: "Oncology and haematology",
					description:
						"Modern diagnostics, drug therapy, radiation therapy, targeted drugs, CAR-T and other areas of cell immunotherapy. The option of a second opinion from specialised oncologists.",
				},
				{
					slug: "neurology-child-rehabilitation",
					title: "Neurology and paediatric rehabilitation",
					description:
						"Rehabilitation programmes for cerebral palsy, the consequences of stroke, traumatic brain injury and other neurological disorders. Some specialised centres use robotic rehabilitation and comprehensive recovery techniques.",
				},
				{
					slug: "high-tech-rehabilitation",
					title: "High-tech rehabilitation",
					description:
						"Robotic training devices, exoskeletons, hardware-based methods for restoring motor functions and individual rehabilitation programmes.",
				},
				{
					slug: "ophthalmology",
					title: "Ophthalmology",
					description:
						"Comprehensive vision diagnostics, examination of the retina and optic nerve, modern surgical and therapeutic treatment of eye diseases.",
				},
				{
					slug: "traditional-chinese-medicine",
					title: "Traditional Chinese medicine",
					description:
						"Acupuncture, traditional Chinese medicine methods and integrative programmes that can be used as a complement to primary treatment when indicated.",
				},
			],
			whyTitle: "Why do patients consider treatment in China?",
			why: [
				"Development of the country's own medical and biotechnological research.",
				"Major state university hospitals and specialised centres.",
				"Access to a range of modern diagnostic and treatment methods.",
				"Development of international medical departments.",
				"Comprehensive review of complex clinical cases by specialists from different fields.",
			],
			note: "Major medical centres that accept international patients operate in Shanghai, Beijing and Guangzhou. For example, Shanghai runs an international medical service programme based on a number of state hospitals.",
			disclaimer:
				"Every medical case is considered individually. The possibility and appropriateness of treatment in China are determined by the receiving medical organisation after reviewing the patient's documents.",
		},
		turkey: {
			headline:
				"Treatment in Turkey — modern clinics, surgery and medical rehabilitation",
			intro: [
				"Turkey is one of the well-known destinations for international medical tourism. The country is developing a network of multidisciplinary private and public medical institutions equipped with modern diagnostic and surgical equipment.",
				"International patients turn to Turkish clinics for complex surgical operations, treatment of cancer and cardiovascular diseases, organ transplantation, infertility treatment, eye surgery and dental care.",
				"A distinctive feature of Turkish medical tourism is the combination of developed hospital infrastructure, a large number of specialised doctors and an established system for serving international patients.",
				"International departments operate in major medical centres in Istanbul, Ankara, Antalya and Izmir, helping to organise examinations and treatment for patients from other countries.",
			],
			directionsTitle: "Key areas of Turkish medicine",
			directions: [
				{
					slug: "oncology",
					title: "Oncology",
					description:
						"Surgical treatment of tumours, chemotherapy, radiation therapy, radiosurgery and comprehensive management of cancer patients.",
				},
				{
					slug: "cardiology",
					title: "Cardiology and cardiac surgery",
					description:
						"Diagnosis of heart and vascular diseases, surgical interventions and specialised treatment programmes for cardiovascular diseases.",
				},
				{
					slug: "neurosurgery-orthopedics",
					title: "Neurosurgery and orthopaedics",
					description:
						"Treatment of brain and spinal cord diseases, surgery of the spine, joints and the musculoskeletal system.",
				},
				{
					slug: "reproductive-medicine",
					title: "Reproductive medicine",
					description:
						"Diagnosis and treatment of infertility, IVF programmes and specialised gynaecological care.",
				},
				{
					slug: "ophthalmology",
					title: "Ophthalmology",
					description:
						"Diagnosis of eye diseases, laser vision correction and surgical treatment of ophthalmic diseases.",
				},
				{
					slug: "rehabilitation",
					title: "Rehabilitation and restorative medicine",
					description:
						"Physiotherapy, recovery after surgery, injuries and neurological diseases, and medical rehabilitation programmes.",
				},
			],
			whyTitle: "Why choose Turkey?",
			why: [
				"Developed infrastructure of private and public hospitals.",
				"A large choice of multidisciplinary and specialised clinics.",
				"Experience working with international patients.",
				"The opportunity to receive a comprehensive examination and treatment at a single medical centre.",
				"Well-developed transport and tourism infrastructure.",
				"Specialised centres for transplantation, oncology, cardiac surgery and reproductive medicine.",
			],
			note: "The Turkish Ministry of Health specifically highlights transplantation, oncology, cardiac surgery, ophthalmology and IVF among the country's medical tourism areas.",
			process: {
				title: "Organising treatment in Turkey",
				intro:
					"We help select a medical institution taking into account the diagnosis, examination goals and the recommendations of the attending physician.",
				lead: "Our support includes:",
				steps: [
					"Reviewing the available medical documents.",
					"Selecting specialised clinics and doctors.",
					"Sending requests to medical institutions.",
					"Organising preliminary conclusions and cost estimates.",
					"Helping to schedule examinations or treatment.",
					"Assisting with accommodation, transfers and interpreter support.",
				],
			},
			disclaimer:
				"We help organise the medical journey, while medical decisions are made directly by the attending specialists of the selected clinic.",
		},
		"south-korea": {
			headline:
				"Treatment in South Korea — high-precision diagnostics, oncology and modern medical technologies",
			intro: [
				"South Korea occupies a prominent place in the international medical tourism market thanks to its high level of medical technology, modern hospital infrastructure and strong research and clinical centres.",
				"Korean medical institutions are known for high-precision diagnostics, oncology, robotic surgery, cardiology, neurosurgery and preventive medicine.",
				"The country is home to major university hospitals, specialised medical centres and clinics that accept patients from various countries.",
				"Particular attention is paid to comprehensive examinations, early detection of diseases, a personalised approach to diagnostics and the use of modern medical technologies.",
				"South Korea may be of interest to patients who need an expert opinion, in-depth diagnostics or to consider the options of specialised treatment.",
			],
			directionsTitle: "Key areas of South Korean medicine",
			directions: [
				{
					slug: "oncology",
					title: "Oncology",
					description:
						"Comprehensive diagnosis of cancer, surgical treatment, drug and radiation therapy, and multidisciplinary review of complex clinical cases.",
				},
				{
					slug: "robotic-surgery",
					title: "Robotic surgery",
					description:
						"The use of robotic surgical systems and minimally invasive technologies in various surgical fields when appropriately indicated.",
				},
				{
					slug: "diagnostics",
					title: "Comprehensive diagnostics",
					description:
						"Modern imaging methods, laboratory tests, extended examination programmes and expert medical conclusions.",
				},
				{
					slug: "ophthalmology",
					title: "Ophthalmology",
					description:
						"Diagnosis of eye diseases, examination of the retina and optic nerve, specialised ophthalmic care and surgical treatment.",
				},
				{
					slug: "cardiology-neurosurgery",
					title: "Cardiology and neurosurgery",
					description:
						"Modern diagnostics, treatment of heart and vascular diseases, and surgery of the brain and spine.",
				},
				{
					slug: "preventive-checkup",
					title: "Preventive medicine and check-ups",
					description:
						"Comprehensive body examination programmes, risk factor assessment and early detection of possible diseases.",
				},
				{
					slug: "cosmetic-surgery",
					title: "Cosmetic surgery",
					description:
						"Aesthetic surgery of the face and body, reconstructive procedures, plastic surgeon consultations and individual planning based on medical indications.",
				},
			],
			whyTitle: "Why do patients choose South Korea?",
			why: [
				"High-tech medical infrastructure.",
				"Strong university and multidisciplinary hospitals.",
				"Development of robotic and minimally invasive surgery.",
				"Modern diagnostic technologies.",
				"Specialised preventive examination programmes.",
				"Extensive experience in serving international patients.",
			],
			note: "According to official statistics from the South Korean Ministry of Health, about 2.01 million international patients from 201 countries received medical services in the country in 2025. This reflects the scale of the country's international medical destination.",
			process: {
				title: "Organising treatment in South Korea",
				intro:
					"We help patients organise their contact with South Korean medical institutions:",
				lead: "",
				steps: [
					"Selecting a clinic and a specialised doctor.",
					"Preparing medical documents for review.",
					"Organising a request for an expert opinion.",
					"Obtaining information about recommended examinations and treatment options.",
					"Assisting with appointments, travel, accommodation and interpreter support.",
				],
			},
			disclaimer:
				"Every request is considered individually, taking into account the patient's medical history and the capabilities of the specific clinic.",
		},
	},
};
