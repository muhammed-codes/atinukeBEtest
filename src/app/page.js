"use client";
import { useState } from "react";
import { TestEndpoint } from "@/components/TestEndpoint";

const endpoints = [
  // Auth
  { title: "Test Environment", method: "GET", path: "/auth/test-env" },
  { title: "Sign Up", method: "POST", path: "/auth/signup", bodyFields: ["email", "password", "displayName", "profilePhoto", "bio"] },
  { title: "Log In", method: "POST", path: "/auth/login", bodyFields: ["email", "password"] },
  { title: "Forgot Password", method: "POST", path: "/auth/forgot-password", bodyFields: ["email"] },
  { title: "Change Password", method: "POST", path: "/auth/change-password", bodyFields: ["password"] },

  // Profile
  { title: "Get Current Profile", method: "GET", path: "/auth/me" },
  { title: "Update Profile", method: "PUT", path: "/auth/me", bodyFields: ["displayName", "profilePhoto", "bio"] },

  // Body
  { title: "Create Body (Admin)", method: "POST", path: "/body", bodyFields: ["fullname", "sex", "dateOfBirth", "placeOfBirth", "nickname", "phoneNumber", "occupation", "fatherId", "motherId", "isAlive", "deathDate", "maritalStatus", "notes"] },
  { title: "Get Family Tree", method: "GET", path: "/body/tree" },
  { title: "Get Paginated Bodies", method: "GET", path: "/body" },
  { title: "Get Body by ID", method: "GET", path: "/body/:id" },
  { title: "Update Body", method: "PUT", path: "/body/:id", bodyFields: ["fullname", "sex", "dateOfBirth", "placeOfBirth", "nickname", "phoneNumber", "occupation", "fatherId", "motherId", "isAlive", "deathDate", "maritalStatus", "notes"] },
  { title: "Add Spouse (Admin)", method: "POST", path: "/body/:id/spouse", bodyFields: ["spouseId", "status", "marriageDate"] },
  { title: "Update Spouse Status", method: "PUT", path: "/body/:id/spouse/:spouseId", bodyFields: ["status", "endDate"] },
  { title: "Remove Spouse (Admin)", method: "DELETE", path: "/body/:id/spouse/:spouseId" },

  // Admin
  { title: "List Users (Admin)", method: "GET", path: "/admin/users" },
  { title: "Approve User (Admin)", method: "PUT", path: "/admin/users/:id/approve" },
  { title: "Decline User (Admin)", method: "PUT", path: "/admin/users/:id/decline" },
  { title: "Promote User to Admin", method: "PUT", path: "/admin/users/:id/promote" },
  { title: "Link Body to User", method: "PUT", path: "/admin/users/:id/body", bodyFields: ["bodyId"] },
  { title: "Unlink Body from User", method: "DELETE", path: "/admin/users/:id/body" },

  // Cloudinary
  { title: "Get Signed Upload Params", method: "GET", path: "/cloudinary/sign" },
];

const Page = () => {
  const [baseUrl, setBaseUrl] = useState("http://localhost:4000/api");
  const [token, setToken] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-black">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">API Endpoint Tester</h1>
        
        <div className="bg-white p-4 rounded shadow mb-8 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              API Base URL
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-4 py-2 text-black"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="http://localhost:3000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bearer Token (Optional)
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-4 py-2 text-black"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {endpoints.map((ep, index) => (
            <TestEndpoint
              key={index}
              title={ep.title}
              method={ep.method}
              path={ep.path}
              bodyFields={ep.bodyFields}
              baseUrl={baseUrl}
              token={token}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
