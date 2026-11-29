import React from 'react';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArchive, faFilePdf} from "@fortawesome/free-solid-svg-icons";


const CFP = ({topics, className = ""} = {}) => {
  return (
    <div className={className}>
      <p className="md:text-lg">
        Authors are encouraged to submit their papers (4-6 pages) in Russian or English language via the online
        registration system <a href="https://uconfy.com" target="_blank" className="text-indigo-700">uConfy.com</a>.
        The accepted papers will be published in the Conference Proceedings volume (included into the Russian Science
        Citation Index).
      </p>

      <div className="pl-8 mt-8">
        <a href="/downloads/DCCN2027_LaTeX_RU.zip" className="text-indigo-700">
          <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3"/>
          <span className="md:text-lg align-middle">Template in Russian</span>
        </a>
      </div>
      <div className="pl-8 mt-4">
        <a href="/downloads/DCCN2027_LaTeX_ENG.zip" className="text-indigo-700">
          <FontAwesomeIcon icon={faArchive} size="lg" className="mr-3"/>
          <span className="md:text-lg align-middle">Template in English</span>
        </a>
      </div>

      <p className="md:text-lg mt-8">
        Please note, that peer review is double-blind. In order to provide the possibility of double-blind peer review,
        when first submitting the manuscripts the authors are asked to leave empty all fields that may identify the authors
        (names, emails, affiliations, grant support).
        In case a submission is not blinded, it will not move on to the review process.
      </p>

      <h3 className="h3 mt-8">Springer proceedings</h3>

      <p className="md:text-lg mt-8">
        Traditionally, the revised selected submissions in English, recommended by the Program Committee, appear as a stand-alone
        volume of selected extended papers published by Springer in Lecture Notes in Computer Science and Communication in Computer and Information Science series (indexed in Scopus).
      </p>

      <div className="mt-8 mb-12 container mx-auto">
        <div className="flex px-4 flex-wrap items-center justify-around gap-y-8">
          <img src="/images/springer_logo_small.jpg" style={{width: '200px'}}/>
          <img src="/images/ccis_logo_small.jpg" style={{width: '180px'}}/>
        </div>
      </div>

      <p className="md:text-lg mt-8">
        Previous Springer proceedings are available at <a href="https://link.springer.com/conference/dccn" target="_blank" className="text-indigo-700">https://link.springer.com/conference/dccn</a>.
      </p>

      <p className="md:text-lg mt-8">
        After a peer review and plagiarism check, authors of selected submissions will be invited to submit their extended papers (12-15 pages in Springer template).
        After a second round of review the accepted extended papers will be published by Springer.
      </p>

      <div className="pl-8 mt-4">
        <a href="/downloads/code_of_conduct.pdf" className="text-indigo-700">
          <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-4"/>
          <span className="md:text-lg align-middle">Code of Conduct</span>
        </a>
      </div>
    </div>
  )
};

export default CFP;
