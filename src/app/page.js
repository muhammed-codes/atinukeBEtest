"use client";
import { useState } from "react";
import { TestEndpoint } from "@/components/TestEndpoint";

const endpoints = [
  // Tree
  { title: "Get Tree", method: "GET", path: "/tree" },
  { title: "Get Tree Depth", method: "GET", path: "/tree/depth/:level" },
  { title: "Get Ancestors", method: "GET", path: "/tree/:memberId/ancestors" },
  { title: "Get Tree Member", method: "GET", path: "/tree/:memberId" },
  
  // Auth
  { title: "Admin Login", method: "POST", path: "/auth/admin/login", hasBody: true },
  { title: "Verify Access Code", method: "POST", path: "/auth/verify-access-code", hasBody: true },
  
  // Children
  { title: "Get Children by Marriage", method: "GET", path: "/marriages/:id/children" },
  { title: "Get Children by Member", method: "GET", path: "/members/:id/children" },
  { title: "Create Child (Marriage)", method: "POST", path: "/marriages/:id/children", hasBody: true },
  { title: "Create Child (Member)", method: "POST", path: "/members/:id/children", hasBody: true },
  { title: "Update Child", method: "PUT", path: "/children/:id", hasBody: true },
  { title: "Delete Child", method: "DELETE", path: "/children/:id" },

  // Members
  { title: "Get Members", method: "GET", path: "/members" },
  { title: "Get Member by ID", method: "GET", path: "/members/:id" },
  { title: "Create Member", method: "POST", path: "/members", hasBody: true },
  { title: "Update Member", method: "PUT", path: "/members/:id", hasBody: true },
  { title: "Delete Member", method: "DELETE", path: "/members/:id" },
  { title: "Lookup Member", method: "POST", path: "/members/lookup", hasBody: true },

  // Admin
  { title: "Admin Stats", method: "GET", path: "/admin/dashboard/stats" },
  { title: "Admin Members", method: "GET", path: "/admin/members" },
  { title: "Admin Update Member", method: "PUT", path: "/admin/members/:id", hasBody: true },
  { title: "Admin Delete Member", method: "DELETE", path: "/admin/members/:id" },
  { title: "Admin Access Codes", method: "GET", path: "/admin/access-codes" },

  // Upload
  { title: "Upload Photo", method: "POST", path: "/upload/photo", hasBody: true },
  { title: "Delete Photo", method: "DELETE", path: "/upload/photo", hasBody: true },

  // Access Codes
  { title: "Get Access Codes", method: "GET", path: "/access-codes" },
  { title: "Generate Access Code", method: "POST", path: "/access-codes/generate", hasBody: true },
  { title: "Delete Access Code", method: "DELETE", path: "/access-codes/:id" },

  // Marriages
  { title: "Get Marriages", method: "GET", path: "/members/:id/marriages" },
  { title: "Create Marriage", method: "POST", path: "/members/:id/marriages", hasBody: true },
  { title: "Update Marriage", method: "PUT", path: "/marriages/:id", hasBody: true },
  { title: "Delete Marriage", method: "DELETE", path: "/marriages/:id" },
];

const Page = () => {
  const [baseUrl, setBaseUrl] = useState("http://localhost:3000");

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-black">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">API Endpoint Tester</h1>
        
        <div className="bg-white p-4 rounded shadow mb-8">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {endpoints.map((ep, index) => (
            <TestEndpoint
              key={index}
              title={ep.title}
              method={ep.method}
              path={ep.path}
              hasBody={ep.hasBody}
              baseUrl={baseUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
