import React from 'react'
import { Button } from '../ui/button'
import AOS from '../layout/AOS'
import AnimatedFlowchart from '../animated-flowchart'
import Link from 'next/link'
import { registrationLink } from '../data_models/conferences'
import { paperSubmissionDeadlineLabel, abstractAcceptanceLabel, fullPaperDeadlineLabel, TO_BE_ANNOUNCED } from '@/lib/utils'

const PublishingPapers = () => {
  return (
    <AOS>
      <section id="submissions"  className="w-full py-12 md:py-24  bg-white space-y-6">
        <div className="container md:w-11/12 mx-auto px-4 md:px-6 mb-10">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-4 text-green-600">Submitting Papers</h2>
          {/* <p className="mx-auto max-w-[700px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-center mb-6">
              Share your research with the energy experts, students and researchers across Africa. Submit your papers for a chance to present at the yearly Africa International Conference on Energy and Environmental Studies (AICCEES)
            </p> */}

          {/* Two submission routes and the rules for both (AICCEES 2027 Call for Abstracts & Papers) */}
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 mt-8">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6">
              <h3 className="text-xl font-semibold text-green-800 mb-2">Abstract route</h3>
              <p className="text-gray-700 leading-relaxed">
                {"300\u2013500 words, for an oral or poster presentation. Accepted abstracts are published in the book of abstracts."}
              </p>
              <p className="text-sm text-gray-600 mt-3">
                <span className="font-semibold">Deadline:</span> {paperSubmissionDeadlineLabel ?? TO_BE_ANNOUNCED}
                {abstractAcceptanceLabel && <> (acceptance is rolling, until {abstractAcceptanceLabel})</>}
              </p>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-6">
              <h3 className="text-xl font-semibold text-red-800 mb-2">Full paper route</h3>
              <p className="text-gray-700 leading-relaxed">
                Peer-reviewed. Accepted papers receive a DOI in the conference proceedings, published in selected
                Scientific.Net journals indexed in Scopus.
              </p>
              <p className="text-sm text-gray-600 mt-3">
                <span className="font-semibold">Deadline (proceedings):</span> {fullPaperDeadlineLabel ?? TO_BE_ANNOUNCED}
              </p>
            </div>
          </div>
          <ul className="max-w-5xl mx-auto mt-6 space-y-2 text-gray-700 list-disc pl-6">
            <li>Maximum of three submissions per lead author.</li>
            <li>Maximum similarity (plagiarism and AI report): 15%.</li>
            <li>Original work only, not submitted elsewhere.</li>
          </ul>

        </div>
        <AnimatedFlowchart />
        <AOS>
        <div className="flex flex-col sm:flex-row justify-center gap-4 px-4 md:px-0">
          <Button asChild className="bg-green-800 text-white hover:bg-green-700">
            <Link target="_blank" href={registrationLink}>Register for conference</Link>
          </Button>
          <Link
            href="mailto:aiccees@uniport.edu.ng"
            target="_blank"
            className="bg-red-600 text-white hover:bg-red-700 rounded-md px-4 py-2 text-sm font-medium h-10 inline-flex items-center justify-center"
          >
            Submit Your Abstract / Paper
          </Link>
        </div>
        </AOS>
      </section>
    </AOS>
  )
}

export default PublishingPapers