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
	company: {
		name: string;
		activity: string;
		inn: string;
		legalAddress: string;
	};
};

const baseData = {
	phones: [
		// { display: "8 (861) 944-02-44", href: "tel:8619440244" },
		// { display: "8 (903) 411-02-44", href: "tel:9034110244" },
		{ display: "+7 (965) 461-07-48", href: "tel:9654610748" },
	],
	email: "Med.velnes-tour@yandex.ru",
	telegram: {
		url: "https://t.me/medagentour",
	},
	company: {
		name: "ООО Велнес-Юг",
		activity: "Оздоровительный и медицинский туризм. Юг России. Турция.",
		inn: "2311382726",
		legalAddress: "350002, г. Краснодар., ул. Домбайская д 55 к.177",
	},
};

export function getContactData(): ContactData {
	return {
		...baseData,
		emailHref: `mailto:${baseData.email}`,
	};
}
