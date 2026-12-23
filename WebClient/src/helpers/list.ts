import { MaybeRef, MaybeRefOrGetter, toValue } from 'vue';
import { moveArrayElement } from '@vueuse/integrations/useSortable';

/***
 * This helper returns a function for use with useSortables onEnd property
 * @remarks This will not update the filtered list. useSortable might do that, but you should really do that yourself.
 */
export function moveFilteredArrayElementGenerator<T>(
    originalList: MaybeRef<T[]>,
    filteredList: MaybeRefOrGetter<T[]>,
) {
    /**
     * Puts an element that is moved in the filtered list to a new position in the original
     * list, so that the elements before match. When moving to the top of the filtered list,
     * moves it so that the elements after match.
     */
    return (oldIndex: number, newIndex: number) => {
        if (oldIndex == newIndex) return;
        // This is called before elements are moved.

        const staticFilteredList = toValue(filteredList);
        const staticOriginalList = toValue(originalList);

        const element = staticFilteredList[oldIndex];
        const originalOldIndex = staticOriginalList.indexOf(element);

        if (newIndex == 0) {
            const elementAfter = staticFilteredList[0];
            const originalElementAfterIndex = staticOriginalList.indexOf(elementAfter);

            moveArrayElement(originalList, originalOldIndex, originalElementAfterIndex);
            return;
        }

        const elementBeforeIndex = newIndex - (newIndex <= oldIndex ? 1 : 0);
        const elementBefore = staticFilteredList[elementBeforeIndex];

        const originalElementBeforeOldIndex = staticOriginalList.indexOf(elementBefore);
        const originalNewIndex = originalElementBeforeOldIndex + (newIndex <= oldIndex ? 1 : 0);

        moveArrayElement(originalList, originalOldIndex, originalNewIndex);
    };
}
