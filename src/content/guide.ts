export const lessons = {
 greeting: ['Welcome aboard', 'Each island holds a month of our story. I’ll light the way to the first one.'],
 move: ['Meet your ship', 'Try the arrow keys or click the water to sail a little way.'],
 approach: ['Follow the lanterns', 'Sail toward the golden lights at the Harbor of First Hello.'],
 dock: ['Come ashore', 'Drop anchor beside the lighthouse to step onto the island.'],
 read: ['A light in the window', 'Open the lighthouse letter, the photo wall or the Captain’s Log.'],
 star: ['A star for your sky', 'Find the little star on shore and keep it for your constellation.'],
 celebrate: ['Your first constellation star', 'The sea is yours now. Visit any island, in any order, and come back whenever you like.'],
} as const
export type Lesson=keyof typeof lessons|'free'
export const guideCopy={touch:'Drag the round helm or tap the water to move your ship.',still:'Choose a short passage to move along the chart.',hint:'The camera follows you. Later, the small map opens every destination and Settings adjusts the zoom.',next:'Meet my ship',pilot:'Follow the light for me',passage:'Sail a little way',finish:'Explore freely',previous:'Previous instruction',skip:'Skip tutorial',help:'Help',replay:'Replay tutorial',hintLabel:'Hint',guide:'Little Lantern'}

