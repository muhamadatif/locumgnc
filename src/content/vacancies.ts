export type Vacancy = {
  id: string;
  jobId?: number;
  title: string;
  country: string;
  location: string;
  rate: string;
  contract: string;
  category: string;
  isSample: boolean;
  description?: string | null;
  jobDate?: string | null;
};

/**
 * Preview listings used to demonstrate the vacancy-card design.
 * Replace or extend this array (or connect an API) when live vacancies are published.
 * The "These listings are sample content" note is tied to `isSample`.
 */
export const vacancies: Vacancy[] = [
  {
    id: "histopath-south-wales",
    title: "Locum Consultant Histopathologist - South Wales",
    country: "United Kingdom",
    location: "Swansea",
    rate: "£110 - £130 per hour + dependant on experience",
    contract: "Contract",
    category: "Doctors",
    isSample: true,
  },
  {
    id: "histopath-lancashire",
    title: "Locum Consultant Histopathologist - Lancashire",
    country: "United Kingdom",
    location: "Preston, Lancashire",
    rate: "£110 - £120 per hour + dependant on experience",
    contract: "Temporary",
    category: "Doctors",
    isSample: true,
  },
  {
    id: "consultant-respiratory-medicine",
    title: "Consultant Respiratory Medicine",
    country: "United Kingdom",
    location: "Kilmarnock, East Ayrshire",
    rate: "£90.00 - £105.00 per hour",
    contract: "Full-time",
    category: "Doctors",
    isSample: true,
  },
  {
    id: "gp-penrith",
    title: "6 Month GP - Penrith",
    country: "United Kingdom",
    location: "Penrith, Cumbria",
    rate: "£100 - £120 per annum",
    contract: "Full-time",
    category: "Doctors",
    isSample: true,
  },
];

export const liveVacancies = vacancies.filter((vacancy) => !vacancy.isSample);
