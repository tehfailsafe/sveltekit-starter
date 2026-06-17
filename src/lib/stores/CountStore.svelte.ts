import { getCount, updateCount } from '$lib/models/Count';

const CountStore = async () => {
	let count = $state();
	count = await getCount();

	return {
		get count() {
			return count;
		},
		set count(newCount) {
			count = newCount;
			updateCount(newCount);
		},
		increment() {
			count.value += 1;
			updateCount(count);
		}
	};
};

export const countStore = await CountStore();
