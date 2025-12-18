export type Capsule = {
	name: string;
	family: string;
	tag: string;
	price: string;
	copy: string;
	points: string[];
	image: string;
};

export const capsules: Capsule[] = [
	{
		name: 'Lunar Tide cuff',
		family: 'Seri: Lunar',
		tag: 'Yeni',
		price: '32.500 TL',
		copy: 'Mat rodyum, ay tasi tozu ve atlas koordinat gravuru ile limitli cuff formu.',
		points: ['XR prova linki', 'QR arsiv dosyasi', '14 gun icinde beyaz eldiven teslim'],
		image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80'
	},
	{
		name: 'Nocturne torque',
		family: 'Seri: Nocturne',
		tag: 'Favori',
		price: '27.800 TL',
		copy: 'Sisli quartz kakmalar ve obsidyen baglarla gece atolyelerini yansitan bileklik.',
		points: ['Mum maket video raporu', 'Patina bakim karti', 'Seri numarali sertifika'],
		image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
	},
	{
		name: 'Halo hoop',
		family: 'Seri: Halo',
		tag: 'Stokta',
		price: '18.400 TL',
		copy: 'Selcuk motifli filigre kulak halkasi, mikron altin katman ile isitildi.',
		points: ['Cift tarafli gravur', 'Ekstra baglantilar', 'Global sigortali kargo'],
		image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80'
	},
	{
		name: 'Atlas torque mini',
		family: 'Seri: Atlas',
		tag: 'Limitli 25',
		price: '21.900 TL',
		copy: 'Granuler oksit katmani ve mikro zincir detayli torq, gundelik stil icin hafifletildi.',
		points: ['Bakim aboneligi', 'XR olcek onayi', 'Opsiyonel tas dizimi'],
		image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80'
	},
	{
		name: 'Zephyr ring stack',
		family: 'Seri: Zephyr',
		tag: 'Kampanya',
		price: '15.700 TL',
		copy: 'Uc farkli patina katmaniyle nefes alan ring seti, karisik takilabilir modul.',
		points: ['Hibrit yuzey temizligi', 'Portal fotograf paketi', 'Sigortali tasimacilik'],
		image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
	},
	{
		name: 'Haze Orbit collar',
		family: 'Seri: Haze',
		tag: 'Pre-order',
		price: '38.900 TL',
		copy: 'Sisli cam ve gumus katmanlarla kusatilan heykelsi kolye, XR deneyimiyle onaylanir.',
		points: ['Analog eskiz seti', 'Video teslim ritueli', 'Kisisel mesaj plakasi'],
		image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&w=800&q=80'
	}
];
