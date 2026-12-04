export const getShortName = (name: string): string => {
	let shortName = '';
	name.split(' ').forEach((word, index) => {
		if (index < 2) {
			shortName += word[0].toUpperCase();
		}
	});
	return shortName;
};
