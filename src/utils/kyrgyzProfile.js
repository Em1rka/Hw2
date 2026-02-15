const kyrgyzFirstNames = ["Aibek", "Nurbek"];

const kyrgyzLastNames = ["Asanov", "Nurbekov"];

const mailWords = [
  "kyrgyz",
  "ala",
  "too",
  "nomad",
  "besh",
  "barmak",
  "kosh",
  "kol",
  "ak",
  "jol",
];

export function toKyrgyzProfile(user) {
  const index = (user.id - 1) % kyrgyzFirstNames.length;
  const word = mailWords[index];

  return {
    ...user,
    name: `${kyrgyzFirstNames[index]} ${kyrgyzLastNames[index]}`,
    username: `${word}_${word}`,
    email: `${word}.${word}@mail.kg`,
  };
}
