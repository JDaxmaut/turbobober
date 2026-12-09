export type ContactPhone = {
	display: string;
	href: string;
};

export type ContactDetail = {
	title: string;
	value: string;
};

export type ContactData = {
	phones: ContactPhone[];
	email: string;
	emailHref: string;
	telegram: {
		url: string;
	};
	dzen: {
		url: string;
	};
	whatsapp: {
		url: string;
	};
	max: {
		url: string;
	};
	company: {
		name: string;
		activity: string;
		inn: string;
		ogrnip: string;
		legalAddress: string;
	};
};

const baseData = {
	phones: [
		{ display: "+7 (965) 461-07-48", href: "tel:9654610748" },
	],
	email: "Med.velnes-tour@yandex.ru",
	telegram: {
		url: "https://t.me/medagentour",
	},
	dzen: {
		url: "https://m.dzen.ru/medicaltouragent",
	},
	whatsapp: {
		url: "https://wa.me/79654610748",
	},
  max: {
    url: "https://max.ru/channel_medtur",
  },
	company: {
		name: "MedicalTourAgent",
		activity:
			"Оздоровительный и медицинский туризм. Китай, Турция, Южная Корея и Россия.",
		inn: "344222194534",
		ogrnip: "326237500307248",
		legalAddress: "350002, г. Краснодар., ул. Домбайская д 55 к.177",
	},
};

export function getContactData(): ContactData {
	return {
		...baseData,
		emailHref: `mailto:${baseData.email}`,
	};
}
