const coolGreeting = (person) => {
  if (person.isCool == true) {
    return `What is UP ${person.name.toUpperCase()}? How you been doin'?`;
  } else {
    return `Greetings ${person.name}, how have you been lately?`
  }
};

const haveBirthday = (person) => {
  person.age += 1
};

const becomeSecretAgent = (person, spyHandle) => {
  delete person.name;
  person.spyHandle = spyHandle
};

const carMaker = (name, maker, year) => {
  const car = {
    "name": name,
    "year": year,
    "maker": maker,
    needsOilChange: false
  }
  return car
};

const weAreNotFriends = (person) => {
  return person.friends.pop()

};

const listHobbies = (person) => {
  person.hobbies.forEach(element => console.log(`${person.name} likes ${element}.`))

};


const getNextOpponent = (team) => {
  if (team.matches.length === 0) {
    return null
  }
  return team.matches[0].teamName;
};

const listAllKeys = (allKeys) => {
  return Object.keys(allKeys);
};

const listAllValues = (allValues) => {
  return Object.values(allValues);
};

const convertToMatrix = (arr) => {
}

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
