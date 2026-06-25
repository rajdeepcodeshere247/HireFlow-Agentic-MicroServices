const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("../package.json").dependencies;

module.exports = {
  name: "host_recruitment",
  filename: "remoteEntry.js",
  remotes: {
    ats_service: "ats_service@http://localhost:3001/remoteEntry.js",
    interview_dashboard: "interview_dashboard@http://localhost:3002/remoteEntry.js",
    admin_control: "admin_control@http://localhost:3003/remoteEntry.js",
  },
  exposes: {
    "./RecruitmentShell": "./src/components/RecruitmentShell.tsx",
    "./UserContext": "./src/store/UserContext.tsx",
  },
  shared: {
    react: { singleton: true, requiredVersion: deps.react },
    "react-dom": { singleton: true, requiredVersion: deps["react-dom"] },
    zustand: { singleton: true, requiredVersion: deps.zustand },
  },
};
