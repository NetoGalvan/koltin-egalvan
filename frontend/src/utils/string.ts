/**
 * String Utilities
 * Helper functions for string manipulation
 */

/**
 * Highlight mentions in message content
 * Converts @username to highlighted HTML
 */
export const highlightMentions = (
  content: string,
  mentions?: { id: number; name: string }[]
): string => {
  if (!mentions || mentions.length === 0) {
    return content;
  }

  let highlightedContent = content;

  mentions.forEach((user) => {
    const regex = new RegExp(`@${user.name}`, 'gi');
    highlightedContent = highlightedContent.replace(
      regex,
      `<span class="bg-primary-100 text-primary-700 px-1 rounded">@${user.name}</span>`
    );
  });

  return highlightedContent;
};

/**
 * Truncate text to specified length
 */
export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Extract initials from name
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};