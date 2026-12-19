"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Calendar, Download, Circle } from "lucide-react";
import AOS from "../layout/AOS";
import { conferenceVenue, conferenceYear, conferenceEdition, conferenceDateLabel, paperSubmissionOpenLabel, paperSubmissionDeadlineLabel, abstractAcceptanceLabel, fullPaperDeadlineLabel, preConferenceDateLabel, TO_BE_ANNOUNCED, brochure2026Link, report2026Link, proceedings2026Link } from "@/lib/utils";

const info = [
  {
    id: 1,
    status: "red",
    text: "Abstract / Full Research Paper Submission",
    date: paperSubmissionOpenLabel ?? TO_BE_ANNOUNCED,
    description: "Submission portal opens for all participants",
    icon: Calendar,
  },
  {
    id: 2,
    status: "amber",
    text: "Abstract Submission Deadline",
    date: paperSubmissionDeadlineLabel ?? TO_BE_ANNOUNCED,
    description: "Abstracts of 300\u2013500 words, for an oral or poster presentation",
    note: abstractAcceptanceLabel
      ? `Acceptance (rolling): until ${abstractAcceptanceLabel}`
      : null,
    icon: Calendar,
  },
  {
    id: 5,
    status: "amber",
    text: "Full Paper Deadline (Proceedings)",
    date: fullPaperDeadlineLabel ?? TO_BE_ANNOUNCED,
    description: "Full research papers for the peer-reviewed conference proceedings",
    icon: Calendar,
  },
  {
    id: 3,
    status: "green",
    text: "Conference Date",
    date: conferenceDateLabel ?? TO_BE_ANNOUNCED,
    description: "Two days of inspiring presentations, networking, and exhibitions",
    note: preConferenceDateLabel
      ? `Pre-conference events (Clean Energy Innovation Challenge pitch): ${preConferenceDateLabel}`
      : null,
    icon: Calendar,
  },
  {
    id: 4,
    status: "black",
    text: "Conference Venue",
    date: null,
    description: conferenceVenue,
    icon: Calendar,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

// Helper function to get status color
const getStatusColor = (status: string) => {
  switch (status) {
    case "red":
      return "text-red-500";
    case "amber":
      return "text-amber-500";
    case "green":
      return "text-green-400";
    case "black":
      return "text-black";
    default:
      return "text-gray-400";
  }
};

// A Conference Materials button: opens the document when a link is set.
// With no link yet, it looks like the other buttons but does nothing when clicked.
function MaterialButton({ href, label, className, showIcon = true }: { href: string; label: string; className: string; showIcon?: boolean }) {
  const content = (
    <>
      {showIcon && <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />}
      {label}
    </>
  );
  if (!href) {
    return (
      <Button variant="outline" size="lg" type="button" aria-disabled="true" className={`w-full ${className} transition-colors group cursor-default`}>
        {content}
      </Button>
    );
  }
  return (
    <Link target="_blank" href={href}>
      <Button variant="outline" size="lg" className={`w-full ${className} transition-colors group`}>
        {content}
      </Button>
    </Link>
  );
}

function Submissions() {
  return (
    <AOS>
      <section className="w-full bg-gradient-to-b from-green-900 to-green-800 py-16">
        <div className="container md:w-11/12 mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <motion.p
                variants={itemVariants}
                className="text-green-300 text-base tracking-wider uppercase "
              >
                AICCEES {conferenceYear} - <span className="normal-case">{conferenceEdition}</span>
              </motion.p>
              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-header"
              >
                Call for Abstracts &amp; Papers
              </motion.h2>
            </div>

            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mt-12"
            >
              {info.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/15 transition-colors ${
                    // an odd last card (the venue) spans the full width
                    index === info.length - 1 && info.length % 2 === 1 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <Circle
                        className={`w-6 h-6 ${getStatusColor(
                          item.status
                        )} animate-pulse`}
                        fill="currentColor"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold leading-tight">
                        {item.text}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {item.date && (
                      <div className="flex flex-col md:flex-row md:items-center gap-2 text-green-300">
                        <item.icon className="w-4 h-4" />
                        <p className="text-sm">{item.date}</p>
                      </div>
                    )}
                    {item.description &&
                      (item.id === 4 ? (
                        <>
                          <p className="text-gray-200 text-sm">
                            {item.description}
                          </p>
                          <p className="text-gray-200 text-sm">
                            Virtual Attendance via Zoom
                          </p>
                        </>
                      ) : (
                        <p className="text-gray-200 text-sm">
                          {item.description}
                        </p>
                      ))}
                    {item.note && (
                      <p className="text-gray-200 text-sm">{item.note}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* AICCEES 2027 Call for Abstracts & Papers flyer */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center gap-4 mt-10"
            >
              <a
                href="/images/flyers/aiccees-2027-call-for-abstracts-and-papers.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-md rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/20 hover:ring-white/50 transition"
              >
                <img
                  src="/images/flyers/aiccees-2027-call-for-abstracts-and-papers.jpg"
                  alt="AICCEES 2027 Call for Abstracts & Papers: thematic areas, important dates, fees and submission email"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </a>
              <a
                href="/images/flyers/aiccees-2027-call-for-abstracts-and-papers.jpg"
                download="AICCEES-2027-Call-for-Abstracts-and-Papers.jpg"
                className="inline-flex items-center gap-2 rounded-md bg-white text-green-900 font-medium px-4 h-10 hover:bg-green-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download the Call for Abstracts &amp; Papers flyer
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center gap-6 mt-10"
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                Conference Materials
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
                <div className="space-y-4">
                  <h4 className="text-white text-lg font-semibold">
                    Conference Brochures
                  </h4>
                  <div className="flex flex-col gap-4">
                    <MaterialButton
                      href={brochure2026Link}
                      label="2026 Conference Brochure"
                      className="bg-emerald-600 text-white hover:bg-emerald-500 border-emerald-400"
                    />
                    <Link
                      target="_blank"
                      href="https://drive.google.com/file/d/1qwZicrxrCkvxRAsaOJ-htPuI2ivag9Kr/view?usp=drive_link"
                      download="Book_of_abstracts.pdf"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors group border-emerald-400"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        2025 Conference Brochure
                      </Button>
                    </Link>
                    <Link
                      target="_blank"
                      href="https://drive.google.com/file/d/1qcbBNpC9wK2LZI5ZtP1opUksGGzG-skm/view?usp=drive_link"
                      download="Book_of_abstracts.pdf"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors group border-emerald-400"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        2024 Conference Brochure
                      </Button>
                    </Link>
                    <Link
                      target="_blank"
                      href="https://drive.google.com/file/d/1YmD8gAnF-ORh0zxfkX0tiJWmB6h8LuMa/view?usp=sharing"
                      download="Book_of_abstracts.pdf"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors group border-emerald-400"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        2023 Conference Brochure
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-white text-lg font-semibold">
                    Conference Reports
                  </h4>
                  <div className="flex flex-col gap-4">
                    <MaterialButton
                      href={report2026Link}
                      label="2026 Conference Report"
                      className="bg-white/90 text-green-900 hover:bg-white border-green-400"
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <Link
                      href="https://drive.google.com/file/d/19ZK_LBP-h9x66k26Dn2NCa5twOLn3BFr/view?usp=drive_link"
                      download="2025-Conference-Report.pdf"
                      target="_blank"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-white/90 text-green-900 hover:bg-white transition-colors group border-green-400"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        2025 Conference Report
                      </Button>
                    </Link>
                  </div>
                  <div className="flex flex-col gap-4">
                    <Link
                      href="https://drive.google.com/file/d/1bWy3F-O4-kiEtB6iEZJUb_Y3sjetv-VL/view?usp=drive_link"
                      download="2024-Conference-Report.pdf"
                      target="_blank"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-white/90 text-green-900 hover:bg-white transition-colors group border-green-400"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        2024 Conference Report
                      </Button>
                    </Link>
                  </div>
                  <div className="flex flex-col gap-4">
                    <Link
                      href="https://drive.google.com/file/d/1hfZu3e08-7X2kIs076ogpYEvNLTgxtj7"
                      download="2023-Conference-Report.pdf"
                      target="_blank"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-white/90 text-green-900 hover:bg-white transition-colors group border-green-400"
                      >
                        <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                        2023 Conference Report
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white text-lg font-semibold">
                    Conference Proceedings
                  </h4>
                  <div className="flex flex-col gap-4">
                    <MaterialButton
                      href={proceedings2026Link}
                      label="4th Edition (2026) Proceedings"
                      showIcon={false}
                      className="bg-emerald-600 text-white hover:bg-emerald-500 border-emerald-400"
                    />
                    <Link
                      href="https://www.scientific.net/book/the-3rd-africa-international-conference-on-clean-energy-and-energy-storage-aiccees/978-3-0364-3059-1"
                      target="_blank"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors group border-emerald-400"
                      >
                        3rd Edition (2025) Proceedings
                      </Button>
                    </Link>
                    <Link
                      href="https://www.scientific.net/AST.160?utm_source=AST160&utm_medium=email&utm_campaign=AST160_authors&utm_id=AST160"
                      target="_blank"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors group border-emerald-400"
                      >
                        2nd Edition (2024) Proceedings
                      </Button>
                    </Link>
                    <Link
                      href="https://www.scientific.net/book/africa-international-conference-on-clean-energy-and-energy-storage/978-3-0357-3771-4"
                      target="_blank"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors group border-emerald-400"
                      >
                        1st Edition (2023) Proceedings
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </AOS>
  );
}

export default Submissions;
