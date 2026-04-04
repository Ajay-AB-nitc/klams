export const getMLAs = async (req, res) => {
  res.json([
    { id: 1, name: "first MLA", party: "Party", district: "District" },
    { id: 2, name: "second MLA", party: "Party", district: "District" },
    { id: 3, name: "third MLA", party: "Party", district: "District" },
    { id: 3, name: "fourth MLA", party: "Party", district: "District" }
  ]);
};