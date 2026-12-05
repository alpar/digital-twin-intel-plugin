/** JSON tool output renderer shared by every automation tool. */
export const renderJson = (_args, value) => [
    { type: 'text', text: JSON.stringify(value, null, 2) },
];
export function isObjectLike(value) {
    return typeof value === 'object' && value !== null;
}
