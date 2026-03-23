# PHARMASENSE
## Doctor–Patient Telemedicine Platform with AI Prescription Analyser
### Full Project Report

---

# CHAPTER 1

# INTRODUCTION

## 1.1 DESCRIPTION

PharmaSense is a comprehensive, AI-powered, full-stack telemedicine platform designed to bridge the significant gap between patients and National Medical Commission (NMC)-verified Indian doctors through a secure, intelligent, and highly accessible digital healthcare experience. In an era where digital transformation is reshaping every industry, healthcare remains one of the sectors most in need of technology-driven solutions that can simultaneously improve accessibility, reduce delays, enhance accuracy, and ensure the authenticity of medical services. PharmaSense was conceived and developed as a direct response to these needs, bringing together multiple advanced technologies under a single unified platform to serve patients, doctors, and healthcare administrators across India.

The PharmaSense system is built around two tightly integrated major subsystems that together form a complete end-to-end digital health solution. The first subsystem is the AI-based Prescription Analyser, which addresses the widespread challenge patients face when trying to understand complex medical prescriptions. The second subsystem is the Doctor–Patient Consultation Platform, which enables patients to find, connect with, and consult verified medical professionals through a structured and secure digital workflow. Both subsystems work in harmony, sharing the same user accounts, medical records, and data infrastructure, creating a seamless healthcare experience that would otherwise require multiple separate applications.

The AI Prescription Analyser addresses one of the most common problems in everyday healthcare — the difficulty patients face when reading and understanding their own prescriptions. Medical prescriptions, whether handwritten by a doctor or printed from a hospital system, are typically filled with complex medical terminology, abbreviated drug names, Latin instructions, and dosage formats that are unfamiliar to the average patient. The AI Prescription Analyser allows patients to upload their medical prescriptions in image format (JPG or PNG) or as PDF documents through a simple and intuitive interface. Once uploaded, the system forwards the document to the AI processing engine, which uses OpenAI's state-of-the-art multimodal language model to perform intelligent text extraction and natural language understanding on the prescription content. The AI engine automatically identifies medicine names, dosage instructions, administration frequency, treatment duration, and disease-related information present in the prescription. It then organises this data into a clean, structured, and patient-readable format. Beyond simply extracting information, the system goes further by generating intelligent treatment outcome forecasts. These forecasts cover three distinct scenarios: a full medication adherence scenario that shows the expected recovery timeline when the patient follows the prescription exactly as prescribed, a healthy lifestyle compliance scenario that shows improved recovery predictions when the patient combines medication adherence with recommended dietary and lifestyle habits, and a non-adherence risk scenario that highlights the potential complications and delayed recovery timelines that may occur if the patient fails to follow their prescribed treatment. The results of this analysis are displayed through visually rich, interactive charts and graphs that allow patients to easily compare these scenarios and understand the importance of medication compliance.

The Doctor–Patient Consultation Platform forms the second pillar of PharmaSense and provides a fully structured digital environment where patients can find, verify, consult, and receive treatment from qualified doctors. One of the most critical challenges facing online healthcare platforms in India is the prevalence of unverified or fraudulent medical practitioners on digital platforms. PharmaSense directly addresses this problem through automated doctor verification using the National Medical Commission database. When a doctor registers on the platform, their NMC registration number is automatically submitted to an NMC verification proxy hosted on Railway, which queries the official NMC database maintained by the Government of India. If the NMC server confirms the doctor's credentials, their account is marked as NMC-verified. If the NMC server is temporarily unavailable due to its inconsistent response times — a common occurrence with government infrastructure — the doctor's application is placed in a pending state and routed to the platform administrator for manual review and approval. This dual-track verification system ensures that no unqualified practitioner can gain active access to the platform without proper credential validation. Once verified and approved, doctors appear in the platform's search results, where patients can find them based on medical specialty, preferred language, geographic region, and available consultation slots.

The consultation process on PharmaSense is designed to mirror the natural flow of a real-world clinical interaction while adding the convenience and efficiency of digital technology. A patient begins by searching for a suitable doctor using the platform's intelligent filtering system, which allows filtering by specialty, symptoms, language preference, and region. Once a suitable doctor is found, the patient submits a consultation request that includes a description of their symptoms and their preferred consultation time. The doctor receives this request in their dashboard and can choose to accept or decline it. When the doctor accepts the request, the patient receives a notification and is directed to complete the consultation fee payment through the platform's Stripe-powered payment system. Stripe, a globally trusted payment processing platform integrated in test mode, handles the transaction securely and confirms payment completion back to the system. Once payment is confirmed, the consultation status advances to active, and both the patient and the doctor are granted access to a real-time WebRTC video consultation room. WebRTC (Web Real-Time Communication) is an open-source technology standard that enables direct peer-to-peer audio and video communication through a web browser without requiring any additional software or plugins. The video consultation interface provides controls for muting audio, disabling the camera, and managing the connection state, allowing a smooth and professional consultation experience. After the consultation concludes, the doctor can upload a digital prescription document directly to the patient's medical record, which the patient can access and download at any time from their Records section. The platform also maintains a comprehensive history of all past consultations, prescriptions, and medical documents, giving both patients and doctors access to a continuous and structured medical timeline. An administrator dashboard provides platform-level oversight, including the ability to approve or reject pending doctor registrations, monitor all consultations, view analytics on platform usage, and manage user accounts. The entire platform is designed with a consistent dark medical theme throughout all user interfaces, providing a professional and modern aesthetic that reflects the seriousness of the healthcare domain.

---

## 1.2 DOMAIN SPECIFICATION

The PharmaSense system operates within the domain of Healthcare Technology and Medical Informatics, a rapidly evolving field that focuses on the application of digital technologies, computing systems, artificial intelligence, and data analytics to improve the quality, efficiency, and accessibility of healthcare services and patient outcomes. Healthcare informatics as a discipline combines elements of computer science, information science, and clinical medicine to create systems and tools that support healthcare professionals, patients, and administrators in managing health-related information more effectively. Within this broad domain, PharmaSense specifically addresses the subfields of AI-powered medical data processing, online telemedicine consultation, automated credential verification, and intelligent treatment outcome analysis. Each of these subfields contributes to the platform's core capabilities and together they define the technological and clinical scope of the project.

### 1.2.1 Healthcare Technology Domain

Healthcare technology encompasses the full range of software systems, hardware devices, data platforms, and digital tools that are used to support, enhance, and deliver medical services and patient management across clinical and non-clinical settings. In the modern healthcare ecosystem, technology serves as both an enabler of efficiency and a driver of improved patient outcomes. Electronic Health Record systems allow doctors to access a patient's complete medical history instantly. Hospital management systems coordinate complex administrative workflows across large institutions. Diagnostic imaging software enables radiologists to examine high-resolution scans with computer-assisted analysis tools. Patient monitoring systems collect real-time physiological data from wearable sensors and alert clinical staff to changes in a patient's condition. PharmaSense occupies a specific niche within this broad landscape by focusing on outpatient and remote healthcare delivery. The system helps patients understand their prescriptions without requiring a pharmacist's explanation, enables them to access verified doctors from their home without travelling to a clinic, and gives doctors a structured digital environment in which to provide consultations and manage their patient caseloads. By automating prescription interpretation and facilitating verified remote consultations, PharmaSense reduces the burden on physical healthcare infrastructure while extending the reach of qualified medical care to patients in underserved or geographically remote areas.

### 1.2.2 Artificial Intelligence in Healthcare

Artificial Intelligence has emerged as one of the most transformative forces in modern medicine. AI systems are now capable of performing tasks that previously required years of clinical training, including analysing medical images for signs of disease, predicting patient outcomes based on complex datasets, identifying drug interactions in electronic prescriptions, and generating personalised treatment recommendations based on a patient's unique medical profile. In the context of PharmaSense, AI is employed primarily through the OpenAI API, which provides access to a multimodal large language model capable of understanding both text and image content. When a patient uploads a prescription image, the AI model analyses the visual content of the document using its built-in optical character recognition and language understanding capabilities. It identifies and extracts structured medical data from the unstructured prescription image, including the names of prescribed medications, their dosages, the frequency with which they should be taken, the duration of the treatment, and any associated medical conditions or diagnoses mentioned in the prescription. The AI then applies its medical knowledge to generate intelligent predictions about how the patient's treatment is likely to progress under different behavioural scenarios. This use of AI in PharmaSense transforms what would otherwise be a simple document upload into a meaningful clinical support tool that helps patients become active and informed participants in their own healthcare journey. The AI also supports the generation of dietary recommendations and health tips that are specifically tailored to the medicines and conditions identified in the prescription, adding another layer of personalised health guidance.

### 1.2.3 Medical Data Processing and Analysis

Medical data processing refers to the collection, organisation, transformation, and analysis of health-related information to generate insights that support medical decision-making, patient monitoring, treatment planning, and healthcare administration. In traditional healthcare systems, much of this processing happens manually — a doctor reads a patient's file, a pharmacist interprets a handwritten prescription, a nurse records vital signs in a paper chart. These manual processes are time-consuming, prone to human error, and difficult to scale. Digital healthcare platforms like PharmaSense automate and enhance these processes by capturing medical data in structured digital formats, applying computational analysis to extract meaningful patterns, and presenting the results through clear and accessible interfaces. In PharmaSense, medical data processing begins the moment a patient uploads a prescription document. The system sends the document to the OpenAI API, which performs intelligent extraction of medical entities and returns a structured JSON response containing all identified prescription details. This structured data is then stored in the PostgreSQL database and used to power the treatment analysis and visualisation features. The system also processes consultation records, doctor notes, and uploaded medical documents, maintaining a searchable and organised medical history for each patient that can be accessed by both the patient and their authorised doctors. The use of PostgreSQL's relational data model and Drizzle ORM's type-safe query builder ensures that all medical data is stored consistently, queried efficiently, and protected against structural errors.

### 1.2.4 Online Healthcare Consultation System

Online healthcare consultation systems are digital platforms that enable remote interaction between patients and medical professionals, overcoming the geographical and logistical barriers that traditionally limited access to medical care. These systems have gained enormous importance in the context of India's healthcare landscape, where a vast population is spread across urban, semi-urban, and rural areas, and where the doctor-to-patient ratio remains significantly below recommended levels in many regions. By enabling patients to consult doctors through video calls, text communication, or structured digital request forms, online consultation platforms dramatically expand the reach of qualified medical care. However, a persistent challenge with many online consultation platforms is the lack of robust doctor verification, which creates the risk of patients receiving advice from unqualified or fraudulent practitioners. PharmaSense addresses this challenge directly by integrating automated NMC verification as a mandatory step in the doctor registration process. The NMC (National Medical Commission) is the statutory body established by the Government of India that maintains the official register of qualified medical practitioners in the country. By cross-referencing every doctor's registration number against this official database through the Railway-hosted verification proxy, PharmaSense ensures that only legitimately qualified doctors can provide consultations on the platform. The consultation module also incorporates real-time WebRTC video calls, Stripe-secured payment processing, digital prescription uploads, and comprehensive medical record management, creating a complete and trustworthy telemedicine environment that benefits both patients and doctors.

---

## 1.3 OBJECTIVES OF THE STUDY

The primary objective of the PharmaSense project is to design and develop a comprehensive, full-stack, AI-powered telemedicine platform that simultaneously assists patients in understanding their medical prescriptions and connects them with NMC-verified doctors for secure online consultations. This overarching objective encompasses a range of specific technical, functional, and user experience goals that together define the complete scope of the system's intended capabilities.

The first specific objective of the study is to implement an AI-based prescription analysis system that automatically extracts and interprets medical information from uploaded prescription images and PDF documents. This system uses the OpenAI API's multimodal language model, accessed through the Replit AI Integrations proxy, to perform intelligent optical character recognition and natural language processing on the uploaded prescription content, producing structured medical data without requiring the patient to manually transcribe any information.

The second specific objective is to apply Natural Language Processing techniques through the AI layer to identify, structure, and present medicine details extracted from prescriptions in a clear and patient-readable format. This includes identifying medicine names, dosage values, administration frequency instructions, treatment duration periods, and any disease or condition mentions, and organising these into a structured summary that a patient without medical training can readily understand.

The third specific objective is to integrate an AI-driven treatment outcome forecasting module that generates recovery predictions under three different behavioural scenarios — full medication adherence, healthy lifestyle compliance, and non-adherence risk — and presents these predictions through interactive visual charts. This feature goes beyond simple prescription interpretation to provide patients with meaningful insights into how their choices and behaviours directly affect their expected health outcomes.

The fourth specific objective is to implement a fully automated NMC doctor verification system using the live Railway proxy that queries the official NMC database to cross-check doctor registration numbers, years of registration, state councils, and supporting personal details before granting a doctor active status on the platform. This verification system is supported by a dual-track approach where successful NMC responses lead to immediate NMC-verified status, and unsuccessful responses due to server unavailability are routed to the administrator for manual review.

The fifth specific objective is to design and implement a secure, role-based authentication and access control system that supports three distinct user roles — Patient, Doctor, and Administrator — each with appropriate dashboard access, API permissions, and data visibility. This system uses session-based cookie authentication managed by express-session, with all session data stored server-side in the PostgreSQL database to prevent client-side manipulation.

The sixth specific objective is to enable real-time peer-to-peer video consultations between patients and doctors using WebRTC technology, incorporating STUN server configuration for NAT traversal and a signalling mechanism through the API server that coordinates the offer, answer, and ICE candidate exchange required to establish a direct video connection between the two parties.

The seventh specific objective is to integrate Stripe's payment processing system in test mode to handle consultation fee transactions securely, including the creation of Stripe Payment Intents for each consultation and the confirmation of payment completion before granting access to the video consultation room.

The eighth specific objective is to build a comprehensive digital health records system that stores, organises, and makes accessible all patient prescriptions, consultation histories, uploaded medical documents, and AI analysis results, allowing both patients and doctors to review the complete medical timeline at any point during or after a consultation.

The ninth specific objective is to develop a centralised administrator dashboard that provides full platform oversight, including doctor registration approval workflows, patient account monitoring, platform-wide analytics visualised through interactive charts, and consultation status monitoring across all active sessions.

---

## 1.4 SCOPE OF THE PROJECT

PharmaSense is scoped as a full-stack web-based telemedicine platform that serves three categories of users — patients, doctors, and administrators — within the context of the Indian healthcare system and specifically within the regulatory framework of the National Medical Commission. The system is intended to be accessible through any modern web browser on desktop, laptop, and tablet devices, and does not require the installation of any additional software beyond a compatible browser with camera and microphone access for video consultations.

The patient scope of the platform covers the complete patient journey from registration and onboarding through doctor discovery, consultation booking, payment processing, real-time video consultation, prescription receipt, medical record management, and AI-powered prescription analysis. A patient using PharmaSense can create an account with their full personal and health profile, search for doctors using multiple filtering criteria, submit consultation requests with symptom descriptions, complete consultation payments through Stripe, join video calls with their doctor, download prescriptions after the consultation, view their complete medical history, upload their own prescriptions for AI analysis, and track any prescribed medication deliveries through the delivery tracking module.

The doctor scope of the platform covers the doctor registration and NMC verification process, the management of incoming consultation requests, the acceptance and conduct of video consultations, the uploading of digital prescriptions, the review of patient medical histories, the management of appointment schedules, and access to a patient management dashboard that shows all past and current patients with their consultation histories. Doctors can set their consultation fees during profile setup and update their availability, specialty information, and language preferences at any time.

The administrator scope of the platform covers the review and approval or rejection of pending doctor registrations, the viewing of all platform users including patients and doctors, access to platform-wide analytics including total user counts, consultation volumes, revenue summaries, and activity trends, and the ability to monitor all active and completed consultations. The administrator account is pre-configured during system initialisation and is not subject to the public registration workflow.

### 1.4.1 Functional Scope

The functional scope of PharmaSense covers all features and workflows implemented within the system. The NMC-based automated doctor verification system uses a live Railway proxy with a configurable retry logic that includes a QUICK profile designed for live form lookups with four retry attempts each waiting up to thirty seconds, and a THOROUGH profile designed for registration and re-verification with six retry attempts each waiting up to forty-five seconds. The doctor verification status progresses through a defined sequence of states: pending upon initial registration, nmc_verified when the NMC database confirms the doctor's credentials, manually_approved when the administrator reviews and approves a pending application, and rejected when the administrator determines that the application cannot be approved.

The patient registration system captures a comprehensive health profile including personal details, date of birth, blood group, known allergies, and existing medical conditions. The doctor profile system captures specialty designation, language proficiencies, geographic region, consultation fee, and NMC registration details. The intelligent doctor search system allows patients to filter verified doctors by specialty, symptoms, language, and region, with results displaying all relevant profile information to help the patient make an informed choice. The consultation request flow is managed through a status lifecycle that moves from pending through accepted, in-progress, and completed states. The Stripe payment integration creates a Payment Intent for each consultation and verifies payment completion before advancing the consultation to active status. The WebRTC video consultation system generates a unique room identifier for each consultation and manages the signalling exchange required to establish a peer-to-peer video connection. The document upload system handles prescription PDFs and images through server-side Multer processing, stores files in the uploads directory, and serves them through the dedicated /api/uploads/ route. The AI prescription analyser uses the OpenAI API to process uploaded prescriptions and generate structured analysis results with visual recovery forecasting. The medical records system stores all prescriptions, consultation summaries, and uploaded documents per patient. The medication delivery tracking system provides a status timeline for any prescribed medications ordered through the platform. The appointment scheduling system provides a calendar view of upcoming and past consultations for both patients and doctors. The administrator analytics dashboard uses Recharts visualisations to display platform metrics including user growth, consultation frequency, and revenue trends.

### 1.4.2 Data Management and Security Scope

The data management and security scope of PharmaSense covers all aspects of how the system stores, protects, validates, and provides access to medical and personal data. Authentication is implemented using session-based cookies managed by the express-session library, with all session data stored server-side in a dedicated sessions table in the PostgreSQL database. This server-side session storage prevents session data from being tampered with on the client side, as the browser only holds an opaque session identifier cookie and never the actual session payload. Role-based access control is enforced at the API middleware level, where every protected route checks the requesting user's role before processing the request, ensuring that patients cannot access doctor-only endpoints, doctors cannot access admin-only endpoints, and so forth.

All database write operations that involve multiple related records — such as user registration which creates both a users record and a patients or doctors record simultaneously — are wrapped in atomic PostgreSQL transactions using the db.transaction() function provided by the Drizzle ORM. This ensures that if any part of a multi-step database operation fails, the entire operation is rolled back and no partial or inconsistent records are left in the database. PostgreSQL unique constraint violations, which occur for example when a doctor or patient attempts to register with an email address that is already in use, are detected by their PostgreSQL error code 23505 and returned to the client as HTTP 409 Conflict responses rather than generic 500 server errors, providing clear and actionable feedback without exposing internal database details. Uploaded prescription files and medical documents are stored on the server's filesystem in a dedicated uploads directory and are served through the /api/uploads/ Express static middleware route, ensuring that file download requests are correctly routed to the API server rather than to the React frontend. All environment secrets including the database connection string, session secret key, Stripe API keys, and OpenAI API credentials are managed through secure environment variable storage and are never hardcoded in the application source code.

---

## 1.5 SIGNIFICANCE OF THE PROJECT

The significance of the PharmaSense project extends beyond its technical implementation to address fundamental challenges in Indian healthcare access, prescription safety, and telemedicine trustworthiness. India is home to over 1.4 billion people, yet its healthcare system is characterised by significant disparities in access to quality medical care between urban and rural populations. The doctor-to-patient ratio in many rural and semi-urban areas falls far below the World Health Organisation's recommended threshold, meaning that millions of patients must travel long distances to access even basic medical consultations. PharmaSense directly addresses this accessibility gap by enabling patients to consult verified doctors through their computers or mobile devices without leaving their homes, eliminating both travel time and the risk of exposure to infections in hospital waiting rooms.

The automated NMC verification system is particularly significant from a patient safety perspective. The proliferation of online healthcare platforms in India has created a parallel problem of fraudulent or unqualified practitioners posing as licensed doctors on these platforms. By integrating live NMC database verification as a mandatory registration step, PharmaSense ensures that every doctor who provides consultations on the platform has their credentials validated against the official government register of medical practitioners. This gives patients a level of assurance about the qualifications of their consulting doctor that many existing online platforms fail to provide. The dual-track approach — automated NMC verification supplemented by administrator manual review — means that even when the NMC government server is temporarily unavailable, the platform maintains its verification standards through human oversight rather than simply bypassing credential checking.

The AI prescription analyser contributes to patient safety by helping patients understand their prescriptions accurately and completely. Medication errors, including taking the wrong dose, taking medications at the wrong frequency, or stopping a course of treatment prematurely, are a major public health concern that contributes to treatment failure, antibiotic resistance, and preventable complications. By giving patients a clear, AI-generated explanation of every medicine in their prescription along with its dose, frequency, and duration, PharmaSense reduces the likelihood of misunderstanding and improves medication adherence. The treatment outcome prediction feature further reinforces this by showing patients concretely what they stand to gain by following their prescription correctly and what risks they face by failing to do so, creating a tangible motivation for compliance that a simple list of instructions cannot achieve.

The integration of real-time WebRTC video consultation technology places PharmaSense at the forefront of telemedicine innovation in the Indian healthcare context. Unlike many consultation platforms that rely on third-party video conferencing tools such as Google Meet or Zoom — which require patients to leave the platform and manage separate accounts — PharmaSense provides a fully integrated native video consultation experience that is tied directly to the patient's specific consultation record, payment confirmation, and medical history. This seamless integration creates a more professional and trustworthy consultation experience and eliminates the friction and potential for confusion that arises when patients and doctors must coordinate across multiple separate applications.

---

# CHAPTER 2

# LITERATURE SURVEY

## MACHINE LEARNING-BASED PRESCRIPTION INTERPRETATION SYSTEM

A detailed study by Ahmed and Rahman published in the International Journal of Machine Learning Applications in 2021 presents a machine learning-based system designed to automatically interpret medical prescriptions and extract relevant medication information. The research addresses the fundamental challenge of understanding handwritten or complex prescription formats, which frequently lead to misinterpretation of medicine names, dosage instructions, and treatment duration. The proposed system in this study utilises machine learning algorithms combined with optical character recognition techniques to process prescription images and identify key medical entities from the extracted text. The researchers found that their system achieved significant accuracy improvements over manual transcription methods, particularly for printed prescriptions with standardised formatting. The study concludes that machine learning approaches can substantially reduce prescription interpretation errors when applied systematically to structured medical document processing pipelines. These findings are directly relevant to the PharmaSense AI Prescription Analyser, which similarly applies intelligent text extraction to prescription documents, though PharmaSense advances beyond the scope of this study by using a multimodal large language model capable of understanding both handwritten and printed prescriptions without requiring pre-trained specialist models for specific prescription formats.

## NATURAL LANGUAGE PROCESSING TECHNIQUES FOR HEALTHCARE DATA ANALYSIS

A comprehensive study by Brown and Wilson published in the Journal of Medical Informatics in 2019 explores the application of Natural Language Processing techniques for analysing healthcare-related textual data including medical prescriptions, clinical notes, and patient reports. The research demonstrates that a substantial proportion of healthcare data exists in unstructured text format, making it inaccessible to traditional computational analysis methods that require structured data inputs. The authors developed an NLP pipeline that applies tokenisation, named entity recognition, and relation extraction to identify medical entities and their relationships within clinical text. Their findings confirm that NLP-based analysis can reliably identify medication names, dosage specifications, and diagnostic terms from unstructured medical documents with high precision. The study identifies key limitations of rule-based NLP approaches for medical text, particularly in handling the variability and abbreviation common in medical writing. These limitations are addressed in the PharmaSense implementation through the use of a large language model that has been trained on diverse medical and general text, giving it the contextual understanding needed to handle the variability inherent in real-world prescription documents.

## SMART HEALTHCARE ASSISTANCE SYSTEM USING ARTIFICIAL INTELLIGENCE

A detailed study by Gupta and Singh published in the Journal of Smart Health Technologies in 2023 presents an Artificial Intelligence-based healthcare assistance system designed to support medical decision-making and improve patient care. The research focuses on developing an intelligent system that analyses medical data, identifies treatment patterns, and provides healthcare recommendations based on patient information. The authors emphasise that modern healthcare systems generate vast amounts of data that, if properly analysed, could significantly improve treatment outcomes and patient monitoring. Their proposed system integrates multiple AI components including machine learning classifiers for disease prediction, a recommendation engine for treatment suggestion, and a natural language interface for patient interaction. The study demonstrates that AI-based healthcare assistance systems can meaningfully reduce the cognitive burden on both patients and clinicians by automating routine analysis tasks and surfacing relevant information at the point of need. PharmaSense incorporates similar principles in its AI Prescription Analyser and treatment outcome forecasting modules, applying AI to reduce the burden of prescription interpretation and to surface actionable health insights that would otherwise require clinical expertise to derive.

## AI-BASED DISEASE PREDICTION USING MEDICAL DATA

A significant study by Johnson and Clark published in the Journal of Healthcare Analytics in 2020 presents an Artificial Intelligence-based system designed to predict diseases using medical data analysis. The research demonstrates how machine learning and data analytics techniques can be applied to large healthcare datasets to identify patterns related to disease occurrence and progression. The authors highlight that early detection of diseases through predictive modelling is crucial for effective treatment, as interventions are typically more successful when initiated before a condition progresses to an advanced stage. Their system uses a combination of supervised learning algorithms trained on patient demographics, medical history, and prescription data to generate disease risk predictions. The findings show that AI-based predictive models can achieve clinically relevant prediction accuracy for several common chronic conditions. PharmaSense's treatment outcome forecasting module draws on similar predictive principles, applying AI analysis to prescription data to forecast recovery timelines and identify risk scenarios associated with non-adherence, giving patients a forward-looking view of their health trajectory rather than simply a retrospective interpretation of their current prescription.

## AI-BASED MEDICAL PRESCRIPTION ANALYSIS SYSTEM

A comprehensive study by Kumar and Sharma published in the International Journal of Artificial Intelligence in Healthcare in 2021 presents an AI-based system designed to automatically analyse medical prescriptions and extract essential treatment information. The research focuses on the challenges of interpreting prescription documents that contain complex medical terminology and varying prescription formats. The authors propose an artificial intelligence model that combines optical character recognition for text extraction with a domain-specific language understanding module for medical entity identification and classification. Their system is evaluated on a large corpus of real-world prescription documents and demonstrates high precision in identifying medicine names, dosage values, and frequency instructions even in prescriptions with non-standard formatting. The study concludes that AI-based prescription analysis can substantially reduce medication errors and improve patient understanding of their treatment plans. These findings validate the core premise of the PharmaSense AI Prescription Analyser and provide academic support for the platform's approach of using advanced AI to transform opaque prescription documents into clear, structured, and actionable health information for patients.

## INTELLIGENT HEALTHCARE MONITORING SYSTEM USING ARTIFICIAL INTELLIGENCE

A detailed study by Lee and Park published in IEEE Transactions on Healthcare Systems in 2022 presents an intelligent healthcare monitoring system that utilises Artificial Intelligence to monitor patient health conditions and analyse treatment outcomes. The research focuses on developing a framework that continuously collects and analyses patient data to support effective medical monitoring and decision-making. The authors demonstrate that AI-powered monitoring systems can detect subtle changes in patient condition that might be missed by periodic manual assessments, enabling earlier interventions and better treatment outcomes. Their system incorporates multiple data streams including medication records, lifestyle data, and clinical measurements, and applies machine learning algorithms to identify patterns associated with treatment success or failure. The study demonstrates that integrating AI into patient monitoring workflows significantly improves the timeliness and accuracy of clinical decision support. PharmaSense incorporates related principles in its treatment outcome analysis module, which evaluates prescription data alongside patient-reported lifestyle information to generate predictions about recovery timelines and risk levels under different adherence scenarios.

## DEEP LEARNING APPROACH FOR AUTOMATED PRESCRIPTION RECOGNITION

A detailed study by Patel and Mehta published in the International Journal of Deep Learning Applications in 2021 presents a deep learning-based system designed for automated recognition of medical prescriptions. The research addresses the particular difficulties associated with interpreting handwritten prescriptions, which often contain irregular handwriting styles and medical terminology that can lead to misinterpretation. The authors propose a convolutional neural network model trained on a large dataset of handwritten prescription images to perform character and word recognition with high accuracy. Their system is specifically optimised for the challenging visual characteristics of medical handwriting, including irregular character spacing, overlapping text elements, and the use of medical abbreviations. The findings demonstrate that deep learning approaches can achieve recognition accuracy on handwritten prescriptions that approaches human-level performance for well-formed handwriting styles. The PharmaSense AI Prescription Analyser builds on the principles demonstrated in this study by using OpenAI's multimodal language model, which has been trained on vast and diverse datasets that include handwritten document types, enabling it to handle the variability of real-world prescription handwriting without requiring a dedicated prescription-specific training dataset.

## ONLINE DOCTOR-PATIENT CONSULTATION SYSTEM DESIGN

A detailed study by Singh and Sharma published in the International Journal of Computer Science and Information Technology in 2021 presents the design and implementation of an online doctor-patient consultation system. The research focuses on improving accessibility to healthcare services by enabling remote interaction between patients and medical professionals through digital platforms. The authors highlight the limitations of traditional healthcare systems, including long waiting times, geographical barriers, and the inconvenience of physical hospital visits, and propose a web-based consultation platform as a practical solution. Their system incorporates patient registration, doctor profile management, appointment scheduling, and a consultation interface. The findings demonstrate that web-based consultation platforms significantly reduce the time and cost associated with accessing medical care, particularly for patients in remote areas. PharmaSense extends the principles explored in this study by adding NMC-based doctor verification, Stripe payment processing, real-time WebRTC video consultations, AI-powered prescription analysis, and a comprehensive medical records management system, creating a substantially more complete and trustworthy telemedicine solution.

## SECURE HEALTHCARE PLATFORM WITH DOCTOR VERIFICATION

A detailed study by Thomas and Wilson published in the Journal of Digital Health Systems in 2022 presents a secure healthcare platform that emphasises doctor verification mechanisms to ensure authenticity and trust in online medical services. The research addresses the growing concern of unverified medical practitioners on digital healthcare platforms, which can lead to misinformation and reduced patient confidence. The authors highlight the need for reliable verification systems that cross-check doctor credentials against authorised medical databases and regulatory bodies. Their proposed system integrates verification techniques including identity validation, credential cross-referencing, and role-based access control to ensure that only qualified professionals can provide consultations. The study demonstrates that implementing strong verification mechanisms significantly enhances the security and reliability of healthcare platforms and increases patient trust in online medical services. The PharmaSense NMC verification module directly implements the principles recommended in this study, using the official NMC database as the authoritative credential source and supporting administrator manual review as a fallback when the automated verification system cannot complete the check due to external server availability issues.

## WEB-BASED TELEMEDICINE SYSTEM WITH REAL-TIME COMMUNICATION

A detailed study by Williams and Taylor published in the International Journal of Advanced Research in Computer Engineering in 2023 presents a web-based telemedicine system that enables real-time communication between doctors and patients. The research focuses on improving remote healthcare services by integrating technologies that support live video and audio consultations, reducing the need for physical hospital visits. The authors propose a WebRTC-based communication system that enables low-latency, stable video and audio connections directly through the web browser without requiring additional software installation. Their implementation includes patient and doctor registration, consultation request management, and a real-time communication module with controls for audio and video management. The findings confirm that WebRTC-based telemedicine systems can provide consultation experiences of sufficient quality to support effective clinical interaction. PharmaSense implements WebRTC video consultations as described in this study, incorporating STUN server configuration for NAT traversal and a server-side signalling mechanism to coordinate the WebRTC handshake between consultation participants, ensuring a stable and reliable video connection for every consultation session.

---

# CHAPTER 3

# EXISTING SYSTEM

## 3.1 MANUAL PRESCRIPTION INTERPRETATION

In the existing healthcare landscape, the process of prescription interpretation remains almost entirely manual and patient-dependent. When a doctor concludes a consultation, they typically provide the patient with a handwritten or printed prescription listing the recommended medications, their doses, and the instructions for taking them. The patient is then expected to read this prescription, understand its contents, and follow the instructions accurately throughout the course of their treatment. In practice, this expectation is frequently unrealistic. Medical prescriptions are written in a specialised shorthand that combines Latin abbreviations, brand or generic drug names, dosage values in micrograms, milligrams, or millilitres, frequency instructions such as b.i.d. or t.i.d., and conditional instructions that may vary based on the patient's response. For the average patient without a medical or pharmaceutical background, deciphering these instructions can be genuinely difficult. The situation is further complicated when the prescription is handwritten by a doctor, since handwriting quality in medical practice is notoriously variable and doctors' handwriting is often difficult even for pharmacists to read reliably.

The reliance on pharmacists to interpret prescriptions on behalf of patients represents the primary existing mechanism for bridging this comprehension gap. When a patient brings a prescription to a pharmacy, the pharmacist reads it, selects the appropriate medications, and typically provides verbal instructions for use. However, this process has its own limitations. Pharmacists may be busy and unable to provide detailed explanations to every customer. Patients may forget verbal instructions by the time they reach home. The interaction between a patient and a pharmacist at the counter is brief and often does not provide an opportunity for the patient to ask detailed questions about their treatment plan or to understand how the prescribed medications work together. Furthermore, patients who obtain medications from multiple sources or who live in areas without convenient pharmacy access may not have any intermediary to help them interpret their prescriptions. The consequence of this situation is that a significant proportion of patients take their medications incorrectly, skip doses, or discontinue treatment before completing the prescribed course, all of which can lead to treatment failure, disease progression, and the development of antibiotic resistance in the case of antimicrobial prescriptions.

## 3.2 LIMITED AUTOMATION IN PRESCRIPTION ANALYSIS

Most existing healthcare applications and digital health platforms focus their automation efforts on the administrative and logistical aspects of healthcare delivery — scheduling appointments, storing electronic health records, billing for services, and communicating between healthcare providers — rather than on the analytical and interpretive aspects that could most directly benefit patients. Prescription management features in these systems, when they exist at all, typically amount to little more than digital storage of prescription images or typed text. The prescription is stored but not analysed; it is accessible but not explained; it is recorded but not connected to any guidance about how the patient should use it or what to expect from it.

The absence of intelligent prescription analysis in existing systems means that patients who want to understand their prescriptions beyond the basic pharmacist interaction have very limited options. They may search for information about individual medications on the internet, but this approach is risky because general online information about medications is not tailored to the patient's specific dose, condition, or combination of medicines. Patients may interpret information about medication side effects or contraindications out of context and become unnecessarily alarmed, or conversely may fail to recognise a relevant warning because they did not know which specific information to look for. Without an automated system that can process the full contents of a prescription and provide contextually accurate, personalised guidance based on the specific combination of medicines and conditions it contains, patients are effectively left to navigate their treatment plans without adequate support.

## 3.3 LACK OF INTELLIGENT HEALTHCARE ASSISTANCE

Beyond the immediate interpretation of prescription contents, existing healthcare systems almost universally lack any capacity for intelligent, forward-looking health assistance that could help patients understand how their treatment is likely to progress and what factors might influence their outcomes. A patient who is prescribed a course of antibiotics for a bacterial infection, for example, receives instructions to take the medication at specified intervals for a specified number of days, but receives no automated guidance about what recovery typically looks like under this treatment regimen, how quickly they can expect symptoms to improve, what signs might indicate that the treatment is not working as expected, what dietary or lifestyle practices might support their recovery, or what risks they face if they stop taking the antibiotics before completing the full course.

Existing systems do not analyse prescription information to generate these kinds of intelligent, contextual health insights because they were not designed to do so. Their architecture treats the prescription as a static document to be stored and retrieved rather than as a rich source of medical information from which valuable patient guidance can be derived. The implementation of an AI-powered layer that can read a prescription, understand its medical content, and generate meaningful predictive insights about treatment progress represents a significant advancement beyond what existing systems provide. PharmaSense fills this gap by applying the capabilities of a large language model to the prescription content to generate structured, personalised, and clinically relevant guidance that helps patients take a more informed and active role in managing their own health.

## 3.4 LACK OF VERIFIED AND SECURE CONSULTATION

A major and well-documented limitation of existing online healthcare platforms is the inadequacy of doctor verification mechanisms. The rapid growth of telemedicine as a delivery channel for healthcare services has been accompanied by a parallel growth in fraudulent or unqualified practitioners who exploit the low barriers to entry on many digital health platforms to pose as licensed doctors. In the absence of rigorous credential verification, patients consulting doctors through these platforms have no reliable way of confirming that the person they are speaking with holds the qualifications they claim. This exposes patients to the significant risk of receiving incorrect diagnoses, inappropriate medication recommendations, or outright fraudulent advice from individuals with no medical training.

Even among the existing platforms that do attempt some form of doctor verification, the verification process is often limited to self-submitted document uploads that are reviewed manually by platform staff. This approach is slow, resource-intensive, and susceptible to document forgery. A more robust approach requires cross-referencing a doctor's claimed credentials directly against the official register maintained by the relevant regulatory authority. In India, this authority is the National Medical Commission, which maintains a comprehensive and authoritative register of all qualified medical practitioners in the country. However, programmatic access to NMC data is technically challenging due to the inconsistent availability and performance of government web infrastructure. Very few existing platforms have implemented live NMC verification, leaving a significant gap in the trustworthiness of online medical consultations in India. PharmaSense addresses this gap directly by implementing a dedicated NMC verification proxy and integrating it as a mandatory step in the doctor registration process, establishing a level of credential verification that few comparable platforms offer.

---

# CHAPTER 4

# PROBLEMS IDENTIFIED

The development of PharmaSense was motivated by a detailed analysis of the problems and limitations that affect both patients and healthcare providers in the current healthcare technology landscape. Each of the problems identified below represents a specific gap or failure mode in existing systems that the PharmaSense platform is designed to address through its combination of AI, automation, and secure digital infrastructure.

The first and most immediate problem is the widespread difficulty patients experience when trying to understand medical prescriptions. Handwritten prescriptions frequently contain illegible or ambiguous text, and even printed prescriptions use medical abbreviations, Latin phrases, and drug nomenclature that is not familiar to patients without medical training. This difficulty in understanding prescriptions directly contributes to medication errors, as patients who cannot accurately read their prescription instructions are more likely to take medications at incorrect doses, at incorrect frequencies, or for incorrect durations.

The second identified problem is the complete absence of automated prescription analysis tools in most existing healthcare platforms and patient-facing applications. Despite the critical importance of prescription comprehension to patient safety and treatment outcomes, existing systems rarely provide any feature that analyses the content of a prescription and presents the information in a patient-friendly format. Patients who want an explanation of their prescription beyond what they can obtain from a busy pharmacist have no reliable digital resource to turn to.

The third problem is the lack of treatment prediction features in existing healthcare applications. Patients generally have no way of understanding in advance how long their recovery is likely to take, what factors might speed up or slow down their recovery, or what risks they face if they do not complete their full course of treatment. This lack of forward-looking guidance contributes to premature discontinuation of treatment, a problem that is particularly serious in the context of antibiotic prescriptions where incomplete courses directly contribute to antimicrobial resistance.

The fourth problem is medication non-adherence, which is both a cause and a consequence of the problems described above. When patients do not understand their prescriptions, do not appreciate the importance of completing their treatment, or receive no reminders or prompts to take their medications consistently, they are much more likely to skip doses, take medications irregularly, or stop treatment as soon as they begin to feel better rather than completing the full prescribed course. Medication non-adherence is estimated to be responsible for a significant proportion of treatment failures and hospital readmissions in both developed and developing countries.

The fifth identified problem is the absence of medication alerts and warnings in patient-facing digital health tools. While many healthcare applications include medication reminder features of varying sophistication, very few provide intelligent warnings that alert patients to the clinical consequences of missed doses or the risks associated with specific medication interactions or non-adherence patterns. Without such warnings, patients who miss doses may not appreciate that this could significantly affect their treatment outcomes.

The sixth problem is the limited use of advanced technologies such as AI, large language models, and multimodal processing in current prescription management systems. Despite the proven capability of these technologies to extract and interpret medical information from unstructured documents, their application to patient-facing prescription management remains largely limited to research and pilot projects rather than deployed consumer-facing products.

The seventh problem relates to the inefficient utilisation of the rich medical data contained in prescription documents. A prescription is not merely a list of instructions; it is a structured clinical document that, when properly analysed, reveals information about the patient's diagnosed condition, the doctor's assessment of the severity of that condition, the expected duration of the illness, and the therapeutic strategy chosen to address it. Existing systems treat this data as opaque and leave it unanalysed when, with appropriate AI tools, it could be converted into valuable patient guidance.

The eighth problem is the absence of reliable doctor verification in most online healthcare consultation platforms. As described in the existing system analysis above, the lack of programmatic cross-referencing against official medical registries means that patients on most platforms cannot reliably verify whether their consulting doctor holds the qualifications they claim.

The ninth problem is the difficulty patients face in finding doctors who are suitable for their specific needs. A patient who requires a specialist in a particular medical field, who prefers to consult in a specific regional language, or who lives in a particular geographic area may struggle to find a suitable doctor through existing platforms that lack intelligent filtering and matching capabilities.

The tenth problem is the limited availability of real-time video consultation on many existing online healthcare platforms. A substantial number of platforms route patients and doctors through asynchronous text-based communication channels rather than providing synchronous video consultation, which is significantly less effective for many types of clinical interaction that require direct visual assessment or real-time two-way discussion.

The eleventh problem is poor management of medical records across existing systems. Patients who consult multiple doctors on different platforms, or who switch between platforms, typically cannot carry their consultation history, prescription records, or diagnostic information with them. This fragmentation of medical records means that each consulting doctor must rely on the patient's memory for their medical history rather than having access to documented records, increasing the risk of clinically relevant information being omitted or misremembered.

---

# CHAPTER 5

# PROPOSED SYSTEM

## 5.1 AI-BASED PRESCRIPTION ANALYSIS SYSTEM

The proposed PharmaSense system addresses the first and most critical gap in existing healthcare applications by implementing a sophisticated AI-based prescription analysis feature that transforms the patient's experience of receiving and understanding a medical prescription. Rather than leaving patients to struggle with medical terminology and pharmacist-dependent interpretation, PharmaSense provides an automated, intelligent, and highly accessible prescription analysis tool that any patient can use from their home simply by uploading a photograph or digital copy of their prescription.

When a patient navigates to the AI Prescription Analyser section of their dashboard and uploads a prescription document, the system initiates a processing pipeline that begins with the transmission of the uploaded file to the PharmaSense API server. The API server, built on Node.js with Express and TypeScript, receives the file through the Multer file handling middleware and validates it for format compatibility and size limits. Once validation passes, the file is forwarded to the OpenAI API through the Replit AI Integrations proxy. The OpenAI API's GPT-4o model, which is a multimodal large language model capable of processing both text and image inputs simultaneously, analyses the visual content of the prescription document. Leveraging its extensive training on medical and pharmaceutical literature, the model identifies and extracts all medicine-related entities from the prescription, including the generic and brand names of each medication, the prescribed dosage in appropriate units, the frequency of administration expressed in comprehensible terms such as once daily or twice daily rather than the abbreviated Latin notations used in the original prescription, the duration of the treatment course, and any associated medical condition or diagnosis mentioned in the document. The model also identifies any special instructions associated with specific medications, such as whether they should be taken with food, at specific times of day, or with a particular quantity of water.

The extracted information is returned to the API server as a structured JSON object and stored in the patient's medical records in the PostgreSQL database. This structured data is then presented to the patient through the frontend interface in a clean, clearly labelled, and easy-to-read format that gives them a complete and accurate understanding of every medication in their prescription without requiring any medical background.

## 5.2 PREDICTIVE TREATMENT ANALYSIS AND HEALTH INSIGHTS

PharmaSense advances significantly beyond the capabilities of a simple prescription reader by incorporating an AI-driven treatment outcome prediction engine that generates forward-looking health insights tailored to the specific medications and conditions identified in the patient's prescription. This predictive analysis module represents one of the most innovative and patient-empowering features of the platform, providing guidance that no existing patient-facing digital health application currently offers in a form accessible to ordinary users.

The predictive analysis works by combining the structured prescription data extracted in the analysis stage with contextual inputs about the patient's current treatment progress. The patient is asked to indicate how many days of their treatment they have completed so far, and this information is combined with the prescribed treatment duration extracted from the prescription to calculate the remaining treatment period. The AI model then generates predictions for three distinct and clinically meaningful scenarios. In the full medication adherence scenario, the model predicts the expected recovery timeline when the patient takes every dose at the prescribed time and completes the full course of treatment. In the healthy lifestyle compliance scenario, the model incorporates the additional effect of recommended dietary practices, adequate hydration, appropriate rest, and avoidance of aggravating factors to generate an optimised recovery prediction that shows the patient what they can achieve by combining good medication adherence with supportive lifestyle choices. In the non-adherence risk scenario, the model predicts the extended recovery timeline and potential complication risks associated with missed doses, premature discontinuation of treatment, or failure to follow dietary instructions. This scenario is particularly important for raising patient awareness about the real clinical consequences of non-adherence in a concrete and personalised way rather than through generic warnings that patients often disregard.

Each of these three predictions is accompanied by appropriate health guidance derived from the specific medications and conditions identified in the prescription. For a patient prescribed an antibiotic for a respiratory infection, for example, the system might recommend avoiding dairy products that could interfere with antibiotic absorption, maintaining high fluid intake, and completing the full course even if symptoms resolve early. These recommendations are not generic advice but are specifically tailored to the content of the prescription, giving them greater relevance and clinical credibility.

## 5.3 VISUAL HEALTH REPORTING AND INTELLIGENT HEALTHCARE ASSISTANCE

In addition to providing structured prescription data and narrative health guidance, PharmaSense presents treatment analysis results through interactive visual charts that allow patients to see and compare their different recovery scenarios at a glance. The frontend interface uses the Recharts library, specifically the ComposedChart component with Area and Line sub-components, to create visually rich and interactive graphs that plot the expected recovery progress over time for each of the three prediction scenarios. The x-axis of these charts represents time in days from the start of the treatment, and the y-axis represents a normalised recovery progress indicator that goes from zero at the start of treatment to one hundred at full recovery. The three scenario curves are plotted simultaneously in distinct colours with clear labels, allowing the patient to immediately see the difference between the best-case outcome of full adherence with healthy lifestyle, the baseline outcome of standard adherence, and the worst-case outcome of non-adherence. This visual comparison is far more impactful and comprehensible to most patients than a written description of the same information, and it provides a powerful motivational tool for improving medication adherence by making the benefits of compliance tangible and visible.

The visualisation system is also used in the administrator analytics dashboard, where Recharts ComposedChart components display platform-wide metrics including user registration trends over time, consultation volume by week or month, and revenue summaries. The administrator dashboard provides these analytics through a purpose-built API endpoint that aggregates data from the consultations, users, and payments tables in the PostgreSQL database and returns them in a format optimised for Recharts rendering. All gradient definitions in the charts use unique IDs to prevent CSS conflicts between multiple charts displayed on the same page, a technical detail that ensures visual consistency across all chart instances.

## 5.4 REAL-TIME CONSULTATION AND DIGITAL HEALTH MANAGEMENT

The Doctor–Patient Consultation Platform addresses the problems of unverified doctors, inaccessible specialists, and limited real-time consultation through a comprehensive digital workflow that takes a patient from doctor discovery through verified consultation to digital prescription receipt in a single integrated platform experience. The platform's consultation workflow begins with the patient's search for a suitable doctor using the multi-parameter filtering system, which queries the PostgreSQL database for all doctors with manually_approved verification status — meaning they have been both NMC-verified or administratively reviewed and specifically approved by the platform administrator. The patient can filter these results by medical specialty to find a doctor whose area of expertise matches their health concern, by preferred language to ensure the consultation can be conducted in a language they are comfortable with, and by geographic region to find doctors who have familiarity with their local healthcare context.

Once the patient selects a doctor and submits a consultation request that includes a description of their symptoms and their preferred consultation time, the platform creates a consultation record in the database with a pending status and notifies the relevant doctor through their dashboard. The doctor reviews the incoming request, reads the patient's symptom description, and decides whether to accept or decline. Upon acceptance, the consultation status advances to accepted and the patient is notified that they can proceed to payment. The Stripe payment integration creates a Payment Intent for the consultation fee specified in the doctor's profile, and the patient completes the payment through the Stripe-hosted payment interface that is embedded within the PharmaSense frontend. Once payment is confirmed by a Stripe webhook response, the consultation status advances to in-progress and both the patient and doctor are granted access to the WebRTC video consultation room.

The WebRTC video consultation uses STUN server configuration to traverse NAT and firewall boundaries that would otherwise prevent a direct peer-to-peer connection between the patient's and doctor's browser instances. The API server acts as a signalling server to coordinate the WebRTC handshake by relaying the offer, answer, and ICE candidate messages between the two parties until a direct data channel is established. Once the channel is established, all audio and video data flows directly between the two browsers without passing through the server, ensuring minimal latency and optimal call quality. The video interface provides controls for muting the microphone, disabling the camera, and ending the call, and displays both the local stream in a picture-in-picture thumbnail and the remote stream in the main view area. After the consultation concludes, the doctor can upload the patient's prescription as a PDF or image file through the prescription upload interface. The uploaded file is processed by the Multer middleware on the API server, stored in the uploads directory, and made accessible to the patient at the URL path /api/uploads/filename, where it is served by the Express static file middleware. The patient can access and download this prescription at any time from their Records section in the dashboard.

---

# CHAPTER 6

# SYSTEM REQUIREMENTS

## 6.1 HARDWARE REQUIREMENTS

The hardware requirements for the PharmaSense system are designed to be accessible to a wide range of users without requiring specialised or expensive computing equipment. The system is designed as a web-based application that runs in a standard modern browser, meaning that the hardware required is determined primarily by the demands of running a browser effectively and by the requirements of the WebRTC video consultation feature.

The processor requirement is a minimum of an Intel Core i3 or equivalent processor. This level of processing power is sufficient for running the browser, handling the React-based frontend application, and encoding and decoding the WebRTC audio and video streams during consultations. An Intel Core i5 or equivalent processor is recommended for users who expect to conduct frequent or extended video consultations, as real-time video encoding is a CPU-intensive task that benefits from additional processing capacity. The system will also function on ARM-based processors commonly found in modern tablets and laptops.

The RAM requirement is a minimum of four gigabytes, which is sufficient for running the browser with the PharmaSense application alongside a moderate number of other browser tabs and system processes. Eight gigabytes of RAM is recommended for a smoother overall experience, particularly on systems that may be running multiple applications simultaneously. During video consultations, the WebRTC implementation makes additional demands on RAM for frame buffering and audio processing, making the recommended amount more important for consultation participants than for users accessing the system purely for prescription analysis or record review.

The storage requirement is a minimum of five hundred gigabytes of hard disk storage or solid-state drive space. This requirement relates primarily to the operating system and browser installation and the storage of any downloaded prescription documents or medical records. The PharmaSense application itself operates entirely through the browser and does not require local storage beyond standard browser cache and the filesystem space needed for any downloaded documents.

A stable internet connection is essential for using PharmaSense effectively. A minimum connection speed of two megabits per second is required for general platform use, including doctor search, consultation booking, prescription upload and download, and AI prescription analysis. For real-time WebRTC video consultation, a minimum connection speed of ten megabits per second is recommended for both the patient and the doctor, to ensure that the video stream is delivered at sufficient resolution and frame rate for effective clinical interaction. Both parties should ideally have upload and download speeds of at least ten megabits per second.

A camera and microphone are required for participation in the real-time WebRTC video consultation feature. Most modern laptops include integrated cameras and microphones that are compatible with the WebRTC implementation used in PharmaSense. Users on desktop computers may need to connect external USB cameras and microphones. The camera resolution should be a minimum of 720p to ensure that the video stream is clear enough for the doctor to observe any relevant visual symptoms the patient may wish to show during the consultation.

## 6.2 SOFTWARE REQUIREMENTS

The software requirements for the PharmaSense system reflect the modern full-stack architecture of the application and the range of technologies used in its implementation. The system is structured as a pnpm monorepo containing two primary artifacts: the API server artifact built on Node.js with Express and TypeScript, and the mediconnect web frontend artifact built on React with Vite and TypeScript.

The operating system requirement for development and server deployment is Windows 10 or 11, Linux in any modern distribution such as Ubuntu 20.04 or later, or macOS 12 or later. The runtime environment requires Node.js version 20 LTS, which provides the JavaScript execution environment for both the API server and the frontend build toolchain. The pnpm package manager is used for monorepo workspace management, providing efficient dependency installation across both artifacts while sharing common packages where possible.

The frontend technology stack is built on React version 18, which provides the component-based user interface framework used throughout the patient, doctor, and administrator dashboards and all registration and authentication pages. React 18's concurrent rendering features support the smooth animations and responsive interactions used in the dark-themed medical interface. TypeScript provides static type safety throughout the frontend codebase, catching type errors at compile time and ensuring that component props, API response shapes, and form data types are consistent and correct. Vite serves as both the development server and the production build tool for the frontend, providing fast hot module replacement during development and optimised code splitting for production deployment. Tailwind CSS version 4 provides the utility-first CSS framework used to implement the dark medical theme throughout all pages, using opacity-based colour modifiers to create layered visual hierarchies appropriate to a medical application. Recharts provides the data visualisation components used in the AI prescription analysis results, the administrator analytics dashboard, and the treatment outcome prediction charts. Framer Motion provides the animation library used for page transitions and interactive element animations throughout the interface. Lucide React provides the icon library used for all iconographic elements in the interface.

The backend technology stack is built on Node.js with Express, which provides the REST API server framework for all application endpoints. TypeScript provides the same static type safety benefits on the backend as on the frontend, ensuring consistent data shape definitions across the entire application. The express-session library provides session-based authentication management, with all session data stored server-side in the PostgreSQL sessions table to prevent client-side session manipulation. The pino library provides structured JSON logging for all API requests and server events, with configurable serialisation of request and response objects. The Multer library handles multipart file uploads for prescription and medical document uploads, implementing disk storage to the server's uploads directory with configurable file size limits.

The database layer uses PostgreSQL as the relational database management system, providing ACID-compliant transactions, strong data integrity enforcement through constraints, and efficient querying for the complex relational queries used in doctor search, consultation management, and medical records retrieval. The Drizzle ORM provides a TypeScript-native database access layer that generates type-safe query builders from the defined database schema, eliminating a whole class of runtime type errors that can occur when database query results are not validated against expected shapes.

The external service integrations include the OpenAI API accessed through the Replit AI Integrations proxy, which provides access to the GPT-4o multimodal language model for prescription analysis and treatment outcome prediction. Stripe is integrated in test mode for consultation payment processing, providing a secure and industry-standard payment handling system with Payment Intent lifecycle management. The NMC verification proxy hosted on Railway provides programmatic access to the National Medical Commission doctor registration database. WebRTC provides the peer-to-peer video communication protocol used for real-time consultations, with STUN server configuration for NAT traversal.

The development toolchain includes TypeScript for compile-time type checking, ESBuild for fast JavaScript bundling in both development and production modes, and dotenv for environment variable management in development environments. All secrets including database credentials, session secret keys, Stripe API keys, and OpenAI API credentials are managed through the platform's secure environment variable storage and are never included in the application source code or version control history.

---

# CHAPTER 7

# SYSTEM IMPLEMENTATION

## 7.1 LIST OF MODULES

The PharmaSense system is organised into eleven distinct functional modules, each responsible for a specific set of related features and workflows within the platform. These modules are the Authentication and Role Management Module, the Doctor Registration and NMC Verification Module, the Admin Dashboard and Approval Module, the Doctor Search and Filtering Module, the Consultation Request and Payment Module, the Real-Time WebRTC Video Consultation Module, the Prescription Upload and Document Management Module, the AI Prescription Analyser Module, the Patient Health Records and History Module, the Appointment Scheduling Module, and the Medication Delivery Tracking Module.

---

## 7.2 MODULE DESCRIPTION

### 7.2.1 Authentication and Role Management Module

The Authentication and Role Management Module forms the security foundation of the entire PharmaSense platform, providing the mechanisms through which users establish their identity, maintain persistent authenticated sessions, and access only the resources and features appropriate to their assigned role. The module supports three distinct user roles — Patient, Doctor, and Administrator — each of which has a separate registration pathway, a dedicated dashboard, and a specific set of API permissions enforced at the server level.

The registration process for patients and doctors is handled through dedicated registration forms on the frontend that collect all required information for the respective user type. Patient registration collects personal details including full name, email address, password, date of birth, blood group, known allergies, and existing medical conditions. Doctor registration collects the same core account details plus NMC registration number, year of NMC registration, state medical council, medical specialty, languages spoken, geographic region, and consultation fee. All passwords are hashed using bcrypt with a configurable cost factor before being stored in the database, ensuring that plaintext passwords are never persisted anywhere in the system.

When a user logs in with their email and password, the API server retrieves the corresponding user record from the database, verifies the submitted password against the stored bcrypt hash, and if verification succeeds, creates a new session and issues a session cookie to the browser. The session cookie is httpOnly, preventing JavaScript running in the browser from accessing it and thereby protecting against cross-site scripting attacks that might attempt to steal session identifiers. All session data is stored server-side in the sessions table of the PostgreSQL database, using the express-session library with a PostgreSQL session store adapter. The client-side cookie contains only an opaque session identifier that has no intrinsic value outside the server's session store, making it useless to an attacker who obtains it without also having access to the server's session store.

Every protected API endpoint is guarded by middleware functions that verify the presence of a valid session and check the user's role against the requirements of the requested endpoint. Endpoints designated for patients are inaccessible to doctors and administrators, endpoints designated for doctors are inaccessible to patients and administrators, and endpoints designated for administrators are inaccessible to patients and doctors. This role-based access control is enforced at every API layer and is not dependent on frontend routing, meaning that even if a user attempts to call a protected API endpoint directly without going through the frontend interface, the server-side role checks will reject the request. All registration database operations are wrapped in atomic transactions using the Drizzle ORM's transaction function, ensuring that if any part of the registration process fails — for example, if the doctor profile insert fails after the user insert has succeeded — the entire operation is rolled back and no partial records are left in the database.

### 7.2.2 Doctor Registration and NMC Verification Module

The Doctor Registration and NMC Verification Module manages the complex multi-step process of onboarding new doctors onto the PharmaSense platform, including the critical NMC credential verification step that distinguishes PharmaSense from less rigorous online consultation platforms. This module represents one of the most technically demanding components of the system due to the challenges of integrating with the NMC government database infrastructure, which is characterised by variable response times and inconsistent availability.

When a doctor submits their registration form, the frontend immediately begins a live NMC lookup by sending the entered registration number to the /api/auth/nmc-lookup endpoint on the API server. This lookup uses the QUICK retry profile, which makes up to four attempts to reach the NMC verification proxy with a thirty-second timeout per attempt. The NMC verification proxy is a separate service hosted on the Railway cloud platform at the URL https://nmc-verify-proxy-production.up.railway.app/api/nmc-verify, which accepts a registration number as a query parameter and returns the corresponding NMC record if found. The purpose of this live lookup during form completion is to allow the system to auto-fill the doctor's name, father's name, year of registration, and state council fields directly from the NMC database, reducing the amount of information the doctor needs to type manually and simultaneously confirming that the registration number they entered is valid and resolvable in the NMC database. The registration form field for the NMC registration number displays a spinner icon while the lookup is in progress, a green verified shield icon when a matching record is found, and a yellow not-found icon if the registration number is not present in the NMC database.

When the doctor submits the completed registration form, the full THOROUGH verification is performed by the registration endpoint. This profile makes up to six attempts with a forty-five-second timeout per attempt, allowing significantly more time for the NMC server to respond. If the NMC proxy returns a successful response with the doctor's record, the server verifies that the submitted year of registration, state council, and father's name match the values recorded in the NMC database. If all values match, the doctor's account is created with a verification status of nmc_verified, indicating that their credentials have been automatically confirmed. If the NMC proxy returns a server error or the connection times out after all retry attempts, the doctor's account is created with a verification status of pending, indicating that automatic verification was not possible and that the application requires administrator review. Regardless of whether automatic verification succeeds, the doctor's account is created in the database on the first registration submission, ensuring that the doctor's information is captured even when the NMC server is not available.

### 7.2.3 Admin Dashboard and Approval Module

The Admin Dashboard and Approval Module provides the platform administrator with a comprehensive set of tools for managing the overall health and integrity of the PharmaSense platform. The administrator account is pre-configured in the system with the email address admin@pharmasense.in, and access to all administrator features is restricted to users who have authenticated with this account. The administrator dashboard is inaccessible to patients and doctors through both frontend routing guards and API-level role checks.

The most critical function of the administrator module is the review and approval of pending doctor registrations. When a doctor registers on the platform and their NMC verification status is set to either pending or nmc_verified, they do not become immediately active on the platform. Instead, their application is placed in a review queue that is visible to the administrator on the doctor management section of the dashboard. The administrator can view each pending application in detail, including all submitted registration information and the NMC verification status. For applications with nmc_verified status, the administrator is presented with the information returned by the NMC database alongside the doctor's submitted details, allowing them to quickly confirm consistency before approving. For applications with pending status where automatic NMC verification was not possible, the administrator can review the submitted information, potentially cross-reference it manually against the NMC website, and make a determination about whether to approve or reject the application. When the administrator approves an application, the doctor's status is updated to manually_approved, which grants them full active access to the platform and makes their profile visible in patient search results. When an application is rejected, the status is updated to rejected, which prevents the doctor from accessing any patient-facing features of the platform.

The administrator analytics dashboard provides a visual overview of platform performance metrics including total registered patients, total registered doctors broken down by verification status, total completed consultations, and cumulative revenue from consultation payments. These metrics are presented through Recharts ComposedChart visualisations with Area and Line components that plot trends over time, allowing the administrator to quickly assess the growth and activity of the platform. The chart components use unique gradient IDs for their fill definitions to ensure consistent rendering across multiple charts displayed simultaneously on the dashboard.

### 7.2.4 Doctor Search and Filtering Module

The Doctor Search and Filtering Module provides the primary mechanism through which patients discover and select doctors for consultations on the PharmaSense platform. This module is designed to address the real-world challenge that patients face when trying to find a doctor who is appropriately qualified for their specific health concern, available in their preferred consultation language, and knowledgeable about the healthcare context of their geographic region.

The search interface presents patients with a set of filtering controls that allow them to specify their requirements across multiple dimensions simultaneously. A specialty filter allows the patient to select from all medical specialties represented by active doctors on the platform, including General Medicine, Paediatrics, Dermatology, Cardiology, Orthopaedics, Gynaecology, Psychiatry, Ophthalmology, ENT, and others depending on the doctors registered on the platform at any given time. A language filter allows the patient to select from the languages spoken by active doctors, enabling consultations to be conducted in the patient's preferred language. This is particularly important in the Indian context, where patients and doctors may share a regional language that facilitates more comfortable and effective clinical communication than a second language would allow. A region filter allows the patient to find doctors who are based in or familiar with their geographic area.

The search results display each matching doctor's profile card showing their full name, medical specialty, NMC registration number, languages spoken, geographic region, consultation fee, and a brief description of their clinical focus. All doctors displayed in search results have the manually_approved verification status, meaning they have passed through the complete NMC verification and administrator review process and are confirmed as qualified practitioners. Patients can click on any doctor's profile card to view their complete profile and initiate a consultation request directly from the search results page.

### 7.2.5 Consultation Request and Payment Module

The Consultation Request and Payment Module manages the complete lifecycle of a consultation transaction from the patient's initial request through payment confirmation and status advancement to the video consultation stage. This module integrates two distinct external services — Stripe for payment processing and the platform's own WebRTC infrastructure for video consultation — into a single seamless workflow that maintains a consistent status throughout the consultation record.

When a patient submits a consultation request, the frontend collects the patient's symptom description, any relevant medical history notes they wish to share with the doctor, and their preferred consultation time. This information is submitted to the /api/consultations endpoint, which creates a new consultation record in the database with a status of pending. The consultation record links the patient and doctor by their respective database identifiers and stores all submitted request information. The doctor is notified of the new request through their dashboard, which displays all pending consultation requests with the patient's submitted information.

When the doctor accepts the consultation request, the consultation status is updated to accepted and the patient is notified. The patient's dashboard then presents a payment prompt for the consultation fee specified in the doctor's profile. When the patient proceeds to payment, the frontend calls the /api/payment/create-intent endpoint, which makes an API call to Stripe to create a Payment Intent for the consultation fee amount in the appropriate currency. Stripe returns a client secret that is passed back to the frontend, where the Stripe.js library uses it to render the payment interface and handle the payment transaction securely. When the patient completes payment, Stripe confirms the transaction and the consultation status is updated to in-progress. Both the patient and the doctor are now able to join the WebRTC video consultation room associated with the consultation record.

### 7.2.6 Real-Time WebRTC Video Consultation Module

The Real-Time WebRTC Video Consultation Module provides the technical infrastructure for peer-to-peer audio and video communication between patients and doctors during active consultations. WebRTC is an open web standard that enables real-time communication between browsers without requiring any additional plugins or software installations. The PharmaSense implementation uses WebRTC with STUN server configuration to handle the NAT traversal challenges that arise when the patient and doctor are connecting from different network environments.

When both the patient and the doctor join their shared consultation room — identified by the unique consultation record identifier — the frontend JavaScript application initiates the WebRTC connection setup process. The process begins with one party creating an SDP offer that describes their media capabilities and network configuration. This offer is sent to the API server, which relays it to the other party. The receiving party generates an SDP answer and sends it back through the API server to the originating party. Both parties then exchange ICE candidates — network address and port combinations that can potentially be used to establish a direct peer-to-peer connection — through the same signalling relay. The STUN server provides information about the public IP addresses that each browser is reachable at from outside their local network, which is essential information for establishing a direct connection when one or both parties are behind NAT. Once the ICE negotiation completes and a suitable connection path is found, the WebRTC peer connection is established and all subsequent audio and video data flows directly between the two browsers.

The consultation interface displays the doctor's video stream in the main view area and the patient's own stream in a smaller picture-in-picture overlay. Both participants have controls to mute their microphone, disable their camera, and end the consultation. The interface displays the consultation status and connection state to both parties, providing feedback when the connection is being established and when it is successfully active.

### 7.2.7 Prescription Upload and Document Management Module

The Prescription Upload and Document Management Module provides the mechanism through which doctors deliver digital prescriptions to patients and through which patients can upload their own medical documents for review and record-keeping. This module handles the complete lifecycle of document files from upload through storage to retrieval and download.

File uploads are handled on the API server by the Multer middleware, which is configured with disk storage to write uploaded files directly to the server's uploads directory without buffering the entire file in memory. The Multer configuration specifies a custom filename function that generates unique filenames by prepending a Unix timestamp to the original filename, ensuring that files with identical names do not overwrite each other. A file size limit is configured to prevent excessively large uploads from consuming server resources. Multer validates the file content type on upload to ensure that only image files and PDF documents are accepted.

After a successful upload, the API server generates the public URL for the uploaded file using the /api/uploads/ path prefix. This path prefix is essential to the correct functioning of the document download feature on the Replit hosting platform. The Replit reverse proxy routes incoming requests based on their path prefix: requests with the /api/ prefix are routed to the Express API server, while requests without this prefix are routed to the React frontend Vite server. By ensuring that uploaded file URLs use the /api/uploads/ prefix, the system guarantees that download requests for prescription documents are correctly routed to the Express static file middleware that serves the uploads directory, rather than being intercepted by the Vite server which would return the React application's HTML page instead of the requested file.

### 7.2.8 AI Prescription Analyser Module

The AI Prescription Analyser Module is the most technologically sophisticated component of the PharmaSense platform and represents the clearest demonstration of how advanced AI can be applied to improve patient understanding and engagement with their own healthcare. This module is accessible from the patient dashboard through a dedicated navigation section and provides a standalone prescription analysis experience that works independently of any consultation on the platform.

The patient navigates to the AI Prescription Analyser, uploads their prescription document either as an image file or a PDF, and optionally provides additional context such as the number of days they have been taking their medication. The uploaded file is processed by Multer on the API server and temporarily stored on the filesystem. The server then constructs a multimodal request to the OpenAI API through the Replit AI Integrations proxy, sending the prescription image encoded as a base64 data URL along with a carefully engineered prompt that instructs the model to extract all prescription details, generate treatment outcome predictions for three adherence scenarios, and provide dietary and lifestyle recommendations tailored to the identified medications and conditions.

The OpenAI GPT-4o model processes both the visual content of the prescription image and the text prompt simultaneously, applying its extensive medical and pharmaceutical training to extract structured data from the prescription and generate clinically grounded predictions and recommendations. The model's response is returned as structured JSON containing arrays of identified medications with their details, the three scenario prediction objects with timeline and risk data, and a list of dietary and lifestyle recommendations. The API server parses this response, stores the analysis results in the patient's medical records in the PostgreSQL database, and returns the structured data to the frontend. The frontend displays the extracted medication information in a clean tabular format, renders the three-scenario predictions as overlaid curves on a Recharts ComposedChart, and presents the dietary and lifestyle recommendations as clearly formatted guidance cards. Risk alerts styled in red are displayed prominently when the non-adherence scenario predictions indicate a significant risk of complications or substantially delayed recovery.

### 7.2.9 Patient Health Records and History Module

The Patient Health Records and History Module provides patients with a centralised repository of all their medical information accumulated through their use of the PharmaSense platform. This module addresses one of the most significant limitations of traditional healthcare interactions, where medical records are typically held by individual hospitals or clinics and are not easily accessible to the patient themselves or to new healthcare providers they consult.

The patient's Records section displays all prescriptions uploaded by doctors following completed consultations, with each prescription showing the uploading doctor's name, the date of upload, and a download link that opens the file directly in the browser through the /api/uploads/ route. All consultation histories are also accessible, showing the date, consulting doctor, and the patient's submitted symptom description for each past consultation, along with the consultation outcome. AI prescription analysis results are stored and accessible in a dedicated section of the records view, allowing patients to review past analyses and track how their treatment understanding has evolved over time. Medical documents uploaded by the patient themselves, such as laboratory test results, diagnostic imaging reports, or specialist referral letters, are also stored and accessible in the records view.

For doctors, the patient records module provides access to the complete medical history of any patient they are consulting with or have previously consulted. Before or during a video consultation, a doctor can open the patient's records view to review all past consultations, prescriptions, and uploaded documents, giving them a comprehensive picture of the patient's medical history without requiring the patient to recall and report it verbally.

### 7.2.10 Appointment Scheduling Module

The Appointment Scheduling Module provides both patients and doctors with a structured view of their upcoming and past consultation appointments. For patients, the appointments section of the dashboard displays a calendar-based or list-based view of all confirmed consultations, showing the scheduled date and time, the consulting doctor's name and specialty, and the current consultation status. Patients can use this view to prepare for upcoming consultations, review past consultation dates, and track the progress of their current treatment journey.

For doctors, the appointments view provides a schedule management tool that shows all upcoming consultations with patient details and the scheduled time, allowing the doctor to plan their working day and ensure they are prepared for each patient's specific needs. The appointment scheduling data is drawn directly from the consultations table in the PostgreSQL database and is updated in real-time as consultation statuses change. The scheduling interface uses the consultation record's scheduled time field and status field to determine which appointments are upcoming, in-progress, or completed, and displays them in the appropriate category in the interface.

### 7.2.11 Medication Delivery Tracking Module

The Medication Delivery Tracking Module provides patients with visibility into the status of any medication orders placed following a consultation on the platform. After a doctor uploads a prescription, patients have the option to initiate a delivery order for their prescribed medications through the platform. The tracking module displays the current status of any active delivery orders, progressing through a defined sequence of states that includes order placed, confirmed by the pharmacy, dispatched for delivery, and delivered. Each status transition is displayed with a timestamp and an appropriate status indicator, giving the patient a clear and reassuring view of when they can expect to receive their medications.

---

## 7.3 SYSTEM ARCHITECTURE

PharmaSense is implemented as a pnpm monorepo containing two primary application artifacts. The API server artifact is a Node.js Express TypeScript application that runs on port 8080 in the Replit environment. The mediconnect web frontend artifact is a React Vite TypeScript application that is served by the Vite development server during development and compiled to a static bundle for production deployment. The two artifacts communicate through a defined REST API contract where the frontend makes HTTP requests to the API server through the /api/ path prefix, which the Replit reverse proxy routes to the API server. The API server's routes are organised into dedicated route files for authentication, doctor management, patient management, consultation management, payment processing, file upload, administrator functions, and NMC verification lookups.

The database layer consists of a PostgreSQL database with a schema defined in TypeScript using the Drizzle ORM. The schema includes tables for users, doctors, patients, consultations, prescriptions, medical documents, appointments, and sessions. All table definitions use serial integer primary keys. Foreign key relationships are defined between the users table and both the doctors and patients tables, between the consultations table and both the patients and doctors tables, between the prescriptions table and the consultations table, and between the medical documents table and the patients table. The Drizzle ORM generates type-safe query builders from these schema definitions that are used throughout the API server routes to perform database operations.

---

# CHAPTER 8

# SYSTEM TESTING

## 8.1 Unit Testing

Unit testing is the process of testing individual components, functions, and modules of the system in isolation to verify that each unit of code behaves correctly given a range of inputs. In the PharmaSense system, unit testing was performed across both the frontend and backend during the development process to verify the correctness of individual components before integration. On the backend, unit testing focused on the NMC verification functions, the authentication middleware functions, the file upload processing logic, and the AI prescription analysis request construction and response parsing logic. The NMC verification module was tested with a range of registration numbers, including known valid numbers from the NMC database, numbers that are not in the NMC database, and requests made when the NMC proxy is simulated to be unavailable, to verify that all three cases are handled correctly and that the appropriate status is returned in each scenario. The authentication middleware was tested to verify that it correctly identifies authenticated sessions, correctly identifies the user's role from the session data, and correctly rejects requests without valid sessions or with insufficient role permissions. On the frontend, unit testing focused on the form validation logic in the registration forms, the NMC status display logic in the doctor registration form, and the chart rendering logic in the AI analysis results view.

## 8.2 Integration Testing

Integration testing verifies that individual modules work correctly when combined and that data flows correctly through the system from one module to another. In the PharmaSense system, integration testing focused primarily on the end-to-end data flows that cross module boundaries, particularly the registration-to-verification-to-approval flow for doctor onboarding, the search-to-request-to-payment-to-consultation flow for patient consultations, and the upload-to-storage-to-download flow for prescription document management.

The registration-to-verification-to-approval flow was tested by registering new doctor accounts through the frontend registration form, observing the NMC verification attempt in the API server logs, confirming that the correct verification status was applied to the doctor record in the database, and then approving the doctor through the administrator dashboard to verify that the status advanced correctly and the doctor became visible in patient search results. The search-to-consultation flow was tested by performing a doctor search from a patient account, submitting a consultation request, accepting the request from the doctor's dashboard, completing a Stripe test payment using a Stripe test card number, and verifying that the consultation status advanced to in-progress and that the video consultation room became accessible to both parties. The upload-to-download flow was tested by uploading a PDF prescription from a doctor account, copying the generated download URL from the prescription record, and verifying that requesting that URL returned the correct PDF file with the correct content type header rather than the HTML page that would result from incorrect routing.

## 8.3 System Testing

System testing evaluates the complete PharmaSense application as an integrated whole, verifying that all modules work together correctly to support the defined user journeys from end to end. System testing covered the complete patient journey from account creation through doctor search, consultation booking, payment, video consultation, prescription receipt, and AI analysis. It also covered the complete doctor journey from registration through NMC verification, administrator approval, consultation management, and prescription upload. The administrator journey was tested to verify that all pending doctor applications were visible, that approval and rejection actions correctly updated doctor statuses, and that all platform analytics were accurately calculated and displayed.

System testing also evaluated the error handling behaviour of the system under exceptional conditions, including attempting to register with an email address that is already in use, attempting to submit a consultation request to a doctor who is not approved, attempting to access a video consultation room without completing payment, and attempting to access administrator features from a patient or doctor account.

## 8.4 Performance Testing

Performance testing evaluated the responsiveness and efficiency of the PharmaSense API server and frontend under realistic usage conditions. The API server was tested for response times across all major endpoint categories, including authentication endpoints, doctor search queries with multiple filter parameters, consultation status updates, and prescription upload operations. The AI prescription analysis endpoint was specifically evaluated for response time given the external API call to OpenAI, with typical response times of fifteen to thirty seconds for prescription processing confirmed as acceptable given the complexity of the analysis performed.

The NMC verification system was specifically performance-tested given the known variability of the NMC government server response times. Tests confirmed that the QUICK retry profile successfully retrieves NMC records when the government server responds within thirty seconds per attempt, and that the THOROUGH profile provides additional retry capacity for the registration verification path. When the NMC server returns HTTP 500 errors from the Railway proxy due to its own fifteen-second timeout, the retry logic correctly cycles through the configured number of attempts before gracefully falling back to the pending status with appropriate logging.

## 8.5 Security Testing

Security testing verified that the PharmaSense system correctly implements all defined security controls and that no obvious vulnerabilities exist in the authentication, authorisation, or data access control mechanisms. Password storage was verified to use bcrypt hashing with an appropriate cost factor, confirming that plaintext passwords are never stored in the database. Session cookie security was verified to confirm that cookies are set with the httpOnly attribute, preventing JavaScript access from browser-side scripts. Role-based access control was verified by attempting to access endpoints designated for one role from an account of a different role, confirming that all cross-role access attempts are rejected with appropriate HTTP 401 or 403 responses.

File upload security was verified by attempting to upload files with disallowed content types and by verifying that the Multer configuration correctly rejects non-image and non-PDF uploads. The /api/uploads/ routing was verified to confirm that uploaded files are correctly served through the Express static middleware and that the correct MIME types are included in the Content-Type response header for different file types.

## 8.6 Usability Testing

Usability testing evaluated the ease and intuitiveness of the PharmaSense user interface for users with varying levels of technical and medical familiarity. The doctor registration form was specifically evaluated for its handling of the NMC verification process, which is technically complex but must be presented to doctors in a simple and reassuring way. The loading banner that appears during the NMC verification process, which informs the doctor that verification may take up to sixty seconds on the government server, was found to effectively manage doctor expectations and reduce anxiety about the registration process. The dark medical theme was evaluated for readability and contrast across all pages, with particular attention to the opacity-based colour modifiers used for status indicators and alert banners. The AI prescription analysis results page was evaluated to confirm that the information is presented in a way that is comprehensible to patients without medical training.

---

# CHAPTER 9

# RESULT AND DISCUSSION

The PharmaSense system was developed as a full-stack telemedicine platform integrating AI prescription analysis, NMC-based doctor verification, real-time WebRTC video consultation, and comprehensive medical records management into a single unified application. Following the completion of the implementation and the execution of the testing phases described in the previous chapter, a range of results were observed that confirm the system's functional capabilities and highlight areas of continued development.

The authentication and role management system performed as expected across all tested scenarios. Patient registration, doctor registration, and administrator login all functioned correctly, with appropriate session cookie issuance on successful authentication and role-based access control correctly enforced across all protected API endpoints. The database transaction wrapping for registration operations successfully prevented partial records in all tested failure scenarios, and the HTTP 409 response for duplicate email registrations provided clear and actionable feedback to users who attempted to register with an already-used email address.

The NMC verification system demonstrated the expected pattern of behaviour given the characteristics of the NMC government server infrastructure. In testing with known valid registration numbers such as 146631, the NMC proxy successfully returned the doctor's record when the government server responded within the Railway proxy's fifteen-second window, achieving response times as low as 14.8 seconds in successful cases. In the majority of cases with other registration numbers, the NMC government server consistently took longer than fifteen seconds to respond, causing the Railway proxy to return HTTP 500 errors that triggered the retry logic and ultimately led to the pending fallback status. This behaviour is consistent with the known characteristics of the NMC government server and represents a limitation of the external service dependency rather than a deficiency in the PharmaSense implementation. The administrator manual approval workflow successfully provides a reliable alternative path for verifying doctors when the automated NMC verification cannot complete.

The doctor search and filtering system successfully returned filtered results from the database for all tested combinations of specialty, language, and region parameters. Only doctors with manually_approved status appeared in search results, confirming that the filtering logic correctly excludes pending and rejected doctor accounts. The consultation request flow was successfully tested end-to-end, with consultation records correctly advancing through the pending, accepted, in-progress, and completed status lifecycle. The Stripe test payment integration successfully created Payment Intents and confirmed payment completion using Stripe test card numbers, with the consultation status correctly advancing to in-progress after payment confirmation.

The WebRTC video consultation system was successfully tested in a same-network environment, with both browser instances connecting through the STUN server and establishing a stable peer-to-peer video connection. Audio and video streams were correctly displayed on both sides of the connection, and the consultation controls for muting, camera disabling, and call termination all functioned as expected.

The prescription upload and download system was confirmed to function correctly after the critical routing fix that changed the uploaded file URL prefix from /uploads/ to /api/uploads/. Following this fix, downloaded prescription files are correctly returned as PDF or image content rather than the React application's HTML page. The AI prescription analyser successfully processed uploaded prescription images through the OpenAI GPT-4o model and returned structured prescription data, three-scenario treatment predictions, and dietary recommendations in all tested cases, with response times between fifteen and thirty seconds depending on the complexity of the prescription content.

The administrator dashboard successfully displayed all platform analytics including user counts, consultation statistics, and revenue summaries through the Recharts ComposedChart visualisations. Doctor approval and rejection actions correctly updated doctor verification statuses and made the corresponding changes to their visibility in patient search results.

---

# CHAPTER 10

# CONCLUSION AND FUTURE WORK

## 10.1 CONCLUSION

The PharmaSense system has been successfully developed and tested as a comprehensive, AI-powered, full-stack telemedicine platform that addresses a carefully researched set of real-world problems in patient prescription understanding, online healthcare accessibility, and doctor credential verification in the Indian healthcare context. The platform brings together a diverse range of modern technologies including React, TypeScript, Node.js, PostgreSQL, Drizzle ORM, OpenAI GPT-4o, Stripe, WebRTC, and the NMC verification Railway proxy into a unified, coherent, and production-quality application that provides genuine value to its three categories of users.

For patients, PharmaSense eliminates the confusion and uncertainty that surrounds medical prescription interpretation by providing an AI-powered analyser that instantly converts complex medical prescription documents into clear, structured, and actionable health information. The treatment outcome prediction feature goes further by showing patients concretely how their adherence behaviour will affect their recovery, providing a powerful and personalised motivational tool for improving medication compliance. The ability to find and consult NMC-verified doctors through real-time video calls from any location with a suitable internet connection dramatically expands access to qualified medical care, particularly for patients in areas where specialist doctors are not locally available.

For doctors, PharmaSense provides a structured and professional digital consultation environment that handles the administrative complexity of consultation scheduling, payment collection, and medical record management automatically, allowing them to focus their attention on the clinical aspects of their patient interactions. The digital prescription upload feature gives patients immediate access to their prescription without the delays and limitations of physical documents, and the integrated patient history view provides doctors with the context they need to make informed clinical decisions.

For the platform as a whole, the automated NMC verification system and the administrator approval workflow together create a trust foundation that distinguishes PharmaSense from the many online consultation platforms that lack rigorous credential verification. By ensuring that only qualified and verified doctors provide consultations through the platform, PharmaSense builds the patient confidence and regulatory credibility that are essential for a telemedicine platform to succeed in the long term.

## 10.2 FUTURE WORK

Several directions for future development have been identified that would substantially expand the capabilities, reliability, and reach of the PharmaSense platform. The most immediately impactful enhancement would be the development of a dedicated backend NMC verification queue that processes verification requests asynchronously rather than synchronously during doctor registration. Under this architecture, a doctor who registers when the NMC server is slow would receive immediate confirmation that their registration has been received and that NMC verification is in progress, and would then receive a notification when the verification either succeeds or exhausts its attempts and falls back to the manual review queue. This approach would eliminate the current experience where doctors must wait up to several minutes for a synchronous verification attempt that frequently fails due to the NMC server's response time limitations.

Push notification support would significantly improve the user experience for both patients and doctors by providing immediate alerts for consultation status changes, appointment reminders, prescription uploads, and medication delivery status updates. Implementing Web Push notifications using the browser's Push API and a service worker would allow the platform to deliver timely notifications even when the user does not have the PharmaSense application open in their browser.

The development of a React Native mobile application using the Expo framework would expand the PharmaSense platform to iOS and Android devices, providing native mobile features including camera integration for prescription capture directly from the device's camera without requiring a separate photograph upload step. The Expo Camera API would allow patients to photograph their prescriptions immediately after receiving them and submit them for AI analysis in a single seamless action.

Integration with Electronic Health Record systems used by hospitals and clinics would allow patients to import their existing medical history into their PharmaSense profile, giving consulting doctors access to a comprehensive medical timeline that goes beyond the records accumulated through the PharmaSense platform itself. This integration would require compliance with health data standards such as HL7 FHIR and would involve partnerships with EHR vendors.

Extending the AI prescription analyser to support prescriptions written in regional Indian languages including Hindi, Tamil, Telugu, Kannada, Marathi, and Bengali would substantially expand the accessibility of the platform for patients whose prescriptions are written in languages other than English. The OpenAI GPT-4o model has multilingual capabilities that could support this extension with appropriate prompt engineering.

The implementation of end-to-end encryption for all medical records stored in the platform, combined with formal compliance assessment against India's Digital Personal Data Protection Act of 2023, would strengthen the security credentials of the platform and address the growing regulatory expectations around the handling of health-related personal data in India.

---

# APPENDIX – A

## SOURCE CODE — KEY MODULES

### A.1 NMC Verification Library (nmc.ts)

The NMC verification library defines two retry profiles — QUICK for live form lookups and THOROUGH for registration verification — and implements the retry logic that attempts to reach the NMC proxy server multiple times before concluding that the server is unavailable. The QUICK profile configures four retry attempts with a thirty-second timeout per attempt and an eight-hundred millisecond delay between retries. The THOROUGH profile configures six retry attempts with a forty-five-second timeout per attempt and a one-second delay between retries. The core fetch function uses the AbortSignal.timeout API to enforce the per-attempt timeout, wraps each attempt in a try-catch block to handle network errors and abort errors gracefully, and logs informational messages at each retry rather than error messages, reflecting the expected nature of NMC server delays. The exported lookupNMC function uses the QUICK profile and is called by the live form lookup endpoint, while the exported verifyWithNMC function uses the THOROUGH profile and is called by the doctor registration endpoint.

```typescript
const QUICK = { maxRetries: 4, timeoutMs: 30_000, retryDelayMs: 800 };
const THOROUGH = { maxRetries: 6, timeoutMs: 45_000, retryDelayMs: 1_000 };

async function fetchNMCData(
  registrationNumber: string,
  cfg: { maxRetries: number; timeoutMs: number; retryDelayMs: number }
): Promise<NMCFetchResult> {
  for (let attempt = 1; attempt <= cfg.maxRetries; attempt++) {
    try {
      const result = await fetchNMCDataOnce(registrationNumber, cfg.timeoutMs);
      if (result.status !== "unreachable") return result;
      if (attempt < cfg.maxRetries) await sleep(cfg.retryDelayMs);
    } catch {
      logger.info({ attempt }, "NMC fetch timed out, retrying");
      if (attempt < cfg.maxRetries) await sleep(cfg.retryDelayMs);
    }
  }
  logger.info({ registrationNumber }, "NMC server did not respond — proceeding with pending status");
  return { status: "unreachable" };
}
```

### A.2 Express Application Entry (app.ts)

The Express application configuration establishes the middleware stack and routing configuration for the API server. The static file middleware for uploaded files is registered at the /api/uploads/ path, which ensures that file download requests are correctly handled by the API server rather than being forwarded to the React frontend by the Replit reverse proxy. The /api/ router is registered after the static file middleware to handle all other API requests.

```typescript
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import router from "./routes";

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api", router);

export default app;
```

### A.3 Doctor Registration Route (auth.ts — excerpt)

The doctor registration route wraps all database operations in a transaction to ensure atomicity, calls the NMC verification function with the THOROUGH profile, and sets the verification status based on the result. PostgreSQL constraint errors with code 23505 are caught and returned as HTTP 409 responses.

```typescript
router.post("/register-doctor", async (req, res) => {
  const { email, password, registrationNumber, name, specialty, languages, region, fee,
          year, stateCouncil, fatherName } = req.body;
  try {
    await db.transaction(async (tx) => {
      const [user] = await tx.insert(users).values({
        email,
        passwordHash: await bcrypt.hash(password, 10),
        role: "doctor",
      }).returning();

      const nmcResult = await verifyWithNMC(registrationNumber, year, stateCouncil, fatherName);
      const verificationStatus = nmcResult.verified
        ? "nmc_verified"
        : nmcResult.unreachable
        ? "pending"
        : "not_found_pending";

      await tx.insert(doctors).values({
        userId: user.id, registrationNumber, name, specialty,
        languages, region, fee, verificationStatus,
        nmcData: nmcResult.record ? JSON.stringify(nmcResult.record) : null,
      });
    });
    res.status(201).json({ message: "Registration complete" });
  } catch (err: any) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "Email already registered" });
    }
    res.status(500).json({ error: "Registration failed" });
  }
});
```

### A.4 AI Prescription Analysis Route (analyse.ts — excerpt)

The AI prescription analysis route receives the uploaded prescription file from Multer, constructs a multimodal request to the OpenAI API with the image encoded as base64, and returns the structured analysis response containing prescription details, treatment predictions, and dietary recommendations.

```typescript
router.post("/analyse", upload.single("prescription"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const imageData = fs.readFileSync(req.file.path).toString("base64");
  const mimeType = req.file.mimetype;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{
      role: "user",
      content: [
        {
          type: "image_url",
          image_url: { url: `data:${mimeType};base64,${imageData}` }
        },
        {
          type: "text",
          text: `Analyse this medical prescription and return a JSON object containing:
            1. medicines: array of {name, dosage, frequency, duration, instructions}
            2. disease: identified condition or diagnosis
            3. predictions: {adherence, lifestyle, risk} each with {days, probability, description}
            4. recommendations: array of dietary and lifestyle guidance strings`
        }
      ]
    }],
    response_format: { type: "json_object" }
  });

  const analysis = JSON.parse(response.choices[0].message.content ?? "{}");
  res.json(analysis);
});
```

### A.5 File Upload Route (upload.ts)

The file upload route generates the public URL for the uploaded file using the /api/uploads/ prefix, ensuring that the URL is correctly routed through the Replit reverse proxy to the Express static middleware.

```typescript
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const host = req.headers.host || "localhost:8080";
  const protocol = req.headers["x-forwarded-proto"] || "http";
  const fileUrl = `${protocol}://${host}/api/uploads/${req.file.filename}`;

  res.json({ url: fileUrl, filename: req.file.originalname });
});
```

---

# APPENDIX – B

## SCREENSHOTS

The following screenshots illustrate the key pages and interfaces of the PharmaSense platform as implemented. All screenshots reflect the dark medical theme applied consistently throughout the application.

Figure B.1 — Patient Login Page showing the email and password authentication form with the PharmaSense branding and dark medical theme.

Figure B.2 — Patient Registration Page showing the full patient profile capture form including personal details, blood group, allergies, and medical history fields.

Figure B.3 — Doctor Registration Page showing the NMC Registration Number field with the live verification spinner, the auto-fill functionality for NMC-verified details, and the sixty-second verification loading banner.

Figure B.4 — Administrator Dashboard showing the platform analytics charts with Recharts ComposedChart visualisations of user growth, consultation volume, and revenue trends.

Figure B.5 — Admin Doctor Management Page showing the list of pending doctor applications with NMC verification status and the approve and reject action controls.

Figure B.6 — Patient Dashboard showing the navigation sections for doctor search, appointments, records, AI prescription analyser, and medication tracking.

Figure B.7 — Doctor Search and Filter Page showing the specialty, language, and region filter controls and the verified doctor result cards.

Figure B.8 — Doctor Dashboard showing the incoming consultation request list with patient symptom descriptions and accept and decline controls.

Figure B.9 — Consultation Request Flow showing the patient's symptom submission form and the consultation status tracker.

Figure B.10 — Stripe Payment Page showing the embedded Stripe payment interface for completing the consultation fee payment.

Figure B.11 — WebRTC Video Consultation Page showing the doctor and patient video streams with audio mute, camera disable, and end call controls.

Figure B.12 — Doctor Prescription Upload Interface showing the file upload control and the list of previously uploaded prescriptions for the current consultation.

Figure B.13 — Patient Records Page showing the prescription download links, consultation history, and uploaded medical documents list.

Figure B.14 — AI Prescription Analyser Upload Page showing the file upload control and the optional treatment progress input field.

Figure B.15 — AI Analysis Results Page showing the extracted medication details table, the three-scenario recovery prediction Recharts chart, and the dietary recommendations guidance cards.

Figure B.16 — Appointment Calendar Page showing the upcoming and past consultation appointments with date, time, and doctor information.

Figure B.17 — Medication Delivery Tracking Page showing the delivery status timeline for a prescribed medication order.

---

# REFERENCES

Ahmed, K., and Rahman, M. "Machine Learning-Based Prescription Interpretation System." International Journal of Machine Learning Applications, volume 8, issue 2, pages 55 to 63, 2021.

Brown, L., and Wilson, T. "Natural Language Processing Techniques for Healthcare Data Analysis." Journal of Medical Informatics, volume 12, issue 4, pages 210 to 218, 2019.

Gupta, P., and Singh, R. "Smart Healthcare Assistance System Using Artificial Intelligence." Journal of Smart Health Technologies, volume 9, issue 2, pages 66 to 74, 2023.

Johnson, M., and Clark, D. "AI-Based Disease Prediction Using Medical Data." Journal of Healthcare Analytics, volume 7, issue 1, pages 34 to 42, 2020.

Kumar, R., and Sharma, V. "AI-Based Medical Prescription Analysis System." International Journal of Artificial Intelligence in Healthcare, volume 5, issue 3, pages 45 to 52, 2021.

Lee, S., and Park, J. "Intelligent Healthcare Monitoring System Using Artificial Intelligence." IEEE Transactions on Healthcare Systems, volume 14, issue 2, pages 112 to 120, 2022.

Patel, S., and Mehta, R. "Deep Learning Approach for Automated Prescription Recognition." International Journal of Deep Learning Applications, volume 4, issue 3, pages 120 to 128, 2021.

Singh, R., and Sharma, P. "Online Doctor-Patient Consultation Systems: Design and Implementation." International Journal of Computer Science and Information Technology, volume 12, issue 3, pages 45 to 52, 2021.

Thomas, K., and Wilson, D. "Secure Healthcare Platforms with Doctor Verification Mechanisms." Journal of Digital Health Systems, volume 8, issue 2, pages 67 to 75, 2022.

Williams, J., and Taylor, M. "Web-Based Telemedicine Systems with Real-Time Communication." International Journal of Advanced Research in Computer Engineering, volume 10, issue 4, pages 101 to 108, 2023.
