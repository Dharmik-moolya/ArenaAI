const createStudyPlan = (memory) => {
  const weakTopics =
    memory.weakTopics || [];

  const strongTopics =
    memory.strongTopics || [];

  const plan = [];

  /*
  ===================================
  Monday
  ===================================
  */

  plan.push({
    day: "Monday",
    focus:
      weakTopics[0] ||
      "Coding Fundamentals",
  });

  /*
  ===================================
  Tuesday
  ===================================
  */

  plan.push({
    day: "Tuesday",
    focus:
      weakTopics[1] ||
      "Debugging Practice",
  });

  /*
  ===================================
  Wednesday
  ===================================
  */

  plan.push({
    day: "Wednesday",
    focus:
      weakTopics[2] ||
      "Security Practice",
  });

  /*
  ===================================
  Thursday
  ===================================
  */

  plan.push({
    day: "Thursday",
    focus: "Revision",
  });

  /*
  ===================================
  Friday
  ===================================
  */

  plan.push({
    day: "Friday",
    focus: "AI Contest",
  });

  /*
  ===================================
  Saturday
  ===================================
  */

  plan.push({
    day: "Saturday",
    focus:
      strongTopics[0] ||
      "Mini Project",
  });

  /*
  ===================================
  Sunday
  ===================================
  */

  plan.push({
    day: "Sunday",
    focus: "Mock Interview",
  });

  return plan;
};

module.exports =
  createStudyPlan;