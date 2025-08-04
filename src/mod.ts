let currentMicrotaskId = 0;


const microtaskRegistry: { [key: number]: boolean | undefined } = {};


const queueClearableMicrotask = (callback: VoidFunction): number => {

	const microtaskId = currentMicrotaskId++;

	microtaskRegistry[microtaskId] = true;

	queueMicrotask(() => microtaskRegistry[microtaskId] ? callback() : 0);

	return microtaskId;
}


const clearMicrotask = (microtaskId: number | undefined): void => microtaskRegistry[microtaskId || -1] = undefined;


export {
	queueClearableMicrotask as queueMicrotask,
	clearMicrotask
};
