import express from "express";
import cors from "cors";
import mlaRoutes from "./routes/mla.routes.js";
import electionRoutes from "./routes/election.routes.js";
import partyRoutes from "./routes/party.routes.js";
import districtRoutes from "./routes/district.routes.js";
import constituencyRoutes from "./routes/constituency.routes.js";
import candidateRoutes from "./routes/candidate.routes.js";
import electionContestRoutes from "./routes/electionContest.routes.js";
import electionResultRoutes from "./routes/electionResult.routes.js";
import mlaTermRoutes from "./routes/mlaTerm.routes.js";
import coalitionRoutes from "./routes/coalition.routes.js";
import coalitionPartyRoutes from "./routes/coalitionParty.routes.js";
import governmentRoutes from "./routes/government.routes.js";
import oppositionRoutes from "./routes/opposition.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/mlas", mlaRoutes);
app.use("/elections", electionRoutes);
app.use("/parties", partyRoutes);
app.use("/districts", districtRoutes);
app.use("/constituencies", constituencyRoutes);
app.use("/candidates", candidateRoutes);
app.use("/electionContests", electionContestRoutes);
app.use("/electionResults", electionResultRoutes);
app.use("/mlaTerms", mlaTermRoutes);
app.use("/coalitions", coalitionRoutes);
app.use("/coalitionParties", coalitionPartyRoutes);
app.use("/governments", governmentRoutes);
app.use("/oppositions", oppositionRoutes);

export default app;