export type EducationTopicKey =
  | "web-software-development"
  | "object-oriented-programming"
  | "design-modeling"
  | "relational-databases"
  | "application-architecture"
  | "api-development";

export type Education = {
  institution: string;
  academicYear: string;
  topicKeys: readonly EducationTopicKey[];
  projectHref: "/projects/cooperative";
};
