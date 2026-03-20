
import React, { useState } from "react";
import { Link } from "react-router-dom";
import CertificatePreview from "../components/CertificatePreview";
import "./Home.css";
import { studentsAPI } from "../services/api";

const features = [
  {
    icon: "👤",
    title: "User Roles & Authentication",
    desc: "Admin and Student roles with secure authentication.",
  },
  {
    icon: "📊",
    title: "Data Management",
    desc: "Admins upload bulk student data via Excel or manual entry.",
  },
  {
    icon: "📜",
    title: "Certificate Generation",
    desc: "Generate professional certificates with unique IDs.",
  },
  {
    icon: "🔍",
    title: "Certificate Search & Retrieval",
    desc: "Search certificates by Certificate ID.",
  },
  {
    icon: "📥",
    title: "Certificate Download",
    desc: "Download certificates in PDF format.",
  },
  {
    icon: "🔒",
    title: "Security & Data Integrity",
    desc: "Secure storage and verification of certificate records.",
  },
];

const Home = () => {
  const [certificateId, setCertificateId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!certificateId.trim()) return;

    setLoading(true);
    setError("");
    setCertificate(null);

    try {
      const result = await studentsAPI.verify(certificateId);

      setCertificate(result);
    } catch (err) {
      setError("Certificate Not Found");
    }

    setLoading(false);
  };

  const clearResult = () => {
    setCertificate(null);
    setError("");
    setCertificateId("");
  };

  return (
    <div>
      {/* Hero */}
      <div className="home-hero">
        <h1>Certificate Verification System</h1>
        <p>
          Securely issue, manage, and verify internship certificates with ease.
        </p>

        <div className="hero-buttons">
          <Link to="/signup" className="btn btn-primary">
            Get Started
          </Link>

          <Link to="/login" className="btn btn-outline">
            Sign In
          </Link>
        </div>
      </div>

      {/* Verify Section */}
      <div className="verify-section">
        <div className="verify-card">
          <h2>🔍 Verify a Certificate</h2>
          <p>
            Enter a Certificate ID below to instantly verify and download it.
          </p>

          <form className="verify-form" onSubmit={handleVerify}>
            <input
              className="form-input verify-input"
              value={certificateId}
              onChange={(e) =>
                setCertificateId(e.target.value.toUpperCase())
              }
              placeholder="e.g. CERT-1EORHY6G"
              disabled={loading}
            />

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !certificateId.trim()}
            >
              {loading ? "Searching..." : "Verify"}
            </button>
          </form>

          {error && (
            <div className="verify-result verify-not-found">
              <span>❌</span>

              <div>
                <strong>Certificate Not Found</strong>
                <p>
                  No certificate matches "<em>{certificateId}</em>"
                </p>
              </div>

              <button
                className="btn btn-outline btn-sm"
                onClick={clearResult}
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {certificate && (
          <div className="verify-cert-wrapper">
            <div
              className={`verify-result ${
                certificate.status === "active"
                  ? "verify-found"
                  : "verify-revoked"
              }`}
            >
              <span>
                {certificate.status === "active" ? "✅" : "⚠️"}
              </span>

              <div>
                <strong>
                  {certificate.status === "active"
                    ? "Certificate Verified!"
                    : "Certificate Revoked"}
                </strong>

                <p>
                  Belongs to <strong>{certificate.studentName}</strong>
                  {" — "}
                  Status:
                  <span
                    className={`status-badge ${certificate.status}`}
                  >
                    {certificate.status}
                  </span>
                </p>
              </div>

              <button
                className="btn btn-outline btn-sm"
                onClick={clearResult}
              >
                Clear
              </button>
            </div>

            <CertificatePreview student={certificate} />
          </div>
        )}
      </div>

      {/* Features */}
      <div className="features-section">
        <h2 className="features-title">Features</h2>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
