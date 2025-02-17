export const parseContacts = (contactsString) => {
  if (!contactsString) return [];

  return contactsString.split("\n").map((contact) => {
    const match = contact.match(/(.*?) - (.*?) \((.*?)\)/);
    if (match) {
      const [, contactName, contactEmail, contactType] = match;
      return {
        contactName: contactName.trim(),
        contactEmail: contactEmail.trim(),
        contactType: { value: contactType.trim(), label: contactType.trim() },
      };
    }
    return null;
  }).filter(Boolean); // Remove null values
};