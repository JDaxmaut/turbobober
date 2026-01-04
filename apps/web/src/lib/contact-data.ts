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
		title: string;
		description: string;
		buttonText: string;
		url: string;
	};
	company: {
		name: string;
		activity: string;
		inn: string;
		legalAddress: string;
	};
	companyDetails: ContactDetail[];
};

const baseData = {
	phones: [
		{ display: "8 (861) 944-02-44", href: "tel:8619440244" },
		{ display: "8 (903) 411-02-44", href: "tel:9034110244" },
	],
	email: "Med.velnes-tour@yandex.ru",
	telegram: {
		title: "Мы в Telegram",
		description:
			"Подпишитесь на наш канал и получайте новости о нашем туризме и программе сопровождения в России и Турции.",
		buttonText: "Перейти в Telegram",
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
		companyDetails: [
			{ title: "Название", value: baseData.company.name },
			{ title: "Деятельность", value: baseData.company.activity },
			{ title: "ИНН", value: baseData.company.inn },
			{ title: "Юр. адрес", value: baseData.company.legalAddress },
		],
	};
}
