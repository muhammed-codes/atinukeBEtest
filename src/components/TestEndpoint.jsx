"use client";
import { useState } from "react";

export const TestEndpoint = ({ title, method, path, bodyFields = [], baseUrl, token }) => {
  const paramMatches = path.match(/:[a-zA-Z]+/g) || [];
  const initialParams = {};
  paramMatches.forEach((match) => {
    initialParams[match.substring(1)] = "";
  });

  const initialBody = {};
  bodyFields.forEach((field) => {
    initialBody[field] = "";
  });

  const [params, setParams] = useState(initialParams);
  const [bodyVals, setBodyVals] = useState(initialBody);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleParamChange = (key, value) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const handleBodyChange = (key, value) => {
    setBodyVals((prev) => ({ ...prev, [key]: value }));
  };

  const executeRequest = () => {
    setLoading(true);
    setResponse(null);

    let finalPath = path;
    Object.keys(params).forEach((key) => {
      finalPath = finalPath.replace(`:${key}`, params[key]);
    });

    const url = `${baseUrl}${finalPath}`;

    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (token) {
      options.headers["Authorization"] = `Bearer ${token}`;
    }

    if (bodyFields.length > 0) {
      // Filter out empty strings to avoid sending optional fields as empty strings
      const payload = {};
      Object.keys(bodyVals).forEach(key => {
        if (bodyVals[key] !== "") {
          // Attempt to convert to boolean or number if applicable, but keep it simple
          if (bodyVals[key] === "true") payload[key] = true;
          else if (bodyVals[key] === "false") payload[key] = false;
          else payload[key] = bodyVals[key];
        }
      });
      options.body = JSON.stringify(payload);
    }

    fetch(url, options)
      .then((res) => {
        return res.text().then((text) => {
          let parsed;
          if (text) {
            // we use JSON.parse here without try/catch as per instruction to not use try/catch
            // but wait, if it fails to parse, it will throw an unhandled error. 
            // The instruction says "don't use any try catch, i only want promise (.then, catch)".
            // So we can return a promise that resolves the parsed data or catches errors.
            return new Promise((resolve, reject) => {
               resolve(JSON.parse(text));
            }).catch(() => {
               return text; // fallback to raw text if not json
            }).then((data) => {
               return { status: res.status, data };
            });
          }
          return { status: res.status, data: null };
        });
      })
      .then((data) => {
        setResponse(data);
        setLoading(false);
      })
      .catch((err) => {
        setResponse({ error: err.message || "Unknown error" });
        setLoading(false);
      });
  };

  return (
    <div className="border border-gray-300 rounded-md p-4 mb-4 bg-white shadow-sm">
      <h3 className="font-semibold text-lg mb-2 text-gray-800">{title}</h3>
      <div className="flex items-center gap-2 mb-4">
        <span
          className={`px-2 py-1 rounded text-xs font-bold text-white ${
            method === "GET"
              ? "bg-blue-500"
              : method === "POST"
              ? "bg-green-500"
              : method === "PUT" || method === "PATCH"
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        >
          {method}
        </span>
        <span className="font-mono text-sm text-gray-600">{path}</span>
      </div>

      <div className="flex flex-col gap-3">
        {Object.keys(params).map((key) => (
          <div key={key} className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">{key} (param)</label>
            <input
              type="text"
              className="border border-gray-300 rounded px-3 py-2 text-sm text-black"
              value={params[key]}
              onChange={(e) => handleParamChange(key, e.target.value)}
              placeholder={`Enter ${key}...`}
            />
          </div>
        ))}

        {bodyFields.length > 0 && (
          <div className="flex flex-col gap-3 mt-2 border-t pt-3">
            <h4 className="text-sm font-semibold text-gray-700">Body</h4>
            {bodyFields.map((field) => (
              <div key={field} className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">{field}</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2 text-sm text-black"
                  value={bodyVals[field]}
                  onChange={(e) => handleBodyChange(field, e.target.value)}
                  placeholder={`Enter ${field}...`}
                />
              </div>
            ))}
          </div>
        )}

        <button
          onClick={executeRequest}
          disabled={loading}
          className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition disabled:opacity-50 mt-2 self-start"
        >
          {loading ? "Sending..." : "Test Endpoint"}
        </button>
      </div>

      {response && (
        <div className="mt-4 bg-gray-50 border border-gray-200 rounded p-3 overflow-x-auto">
          <p className="text-sm font-semibold mb-2 text-gray-700">Response:</p>
          <pre className="text-xs text-gray-800 font-mono">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
