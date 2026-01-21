# Resume.AI Documentation

This document provides a comprehensive overview of the Resume.AI application, covering its architecture, technology stack, design principles, and more.

## 1. Architecture Decisions and Technology Stack

The application is a modern, server-rendered web app built with a focus on developer experience, performance, and leveraging AI capabilities.

### Core Technologies

- **Framework**: **Next.js (App Router)** is used for its robust features, including Server Components, Server Actions, and file-based routing, which simplify development and enhance performance.
- **Language**: **TypeScript** is used throughout the project to ensure type safety, improve code quality, and make the codebase easier to maintain.
- **UI Library**: **React** is the foundational UI library. The UI is built using **ShadCN UI**, a collection of accessible and composable components, which allows for rapid development of a polished and consistent user interface.
- **Styling**: **Tailwind CSS** is used for utility-first styling, enabling a highly customizable and responsive design directly within the component markup.
- **Generative AI**: **Genkit (with Google's Gemini models)** powers all AI-driven features. Genkit provides a structured way to create, manage, and deploy AI flows.

### State Management

- **Client-Side State**: Primarily managed using React Hooks (`useState`, `useEffect`).
- **Persistent State**: The user's resume data is persisted in the browser's local storage via a custom `useLocalStorage` hook. This ensures that a user's work is saved automatically and restored when they return to the app.

### Project Structure

- `src/app/`: Contains the main page and layout files for the Next.js App Router.
- `src/components/`: Houses all React components, divided into `app` (application-specific components) and `ui` (generic ShadCN UI components).
- `src/ai/`: Contains all Genkit-related code, with AI-powered logic encapsulated in `flows`.
- `src/lib/`: Includes utility functions, type definitions (`types.ts`), and initial data structures (`initial-data.ts`).
- `src/hooks/`: Contains custom React hooks, such as `useLocalStorage` and `useToast`.

---

## 2. API Integration Methodology

The application integrates with Google's Generative AI models without relying on traditional REST API endpoints.

- **Genkit Flows**: Backend AI logic is organized into "flows" located in `src/ai/flows/`. Each flow is a server-side function that defines a specific AI task (e.g., `generateCoverLetter`, `improveResume`).
- **Next.js Server Actions**: Each Genkit flow is defined as a Next.js Server Action (`'use server';`). This allows client-side components to directly and securely call these server-side functions as if they were local, eliminating the need for manual API route creation and `fetch` calls.
- **Data Validation with Zod**: The input and output for each AI flow are strictly typed and validated using **Zod schemas**. This ensures that the data exchanged between the client and the AI model is always in the correct format, preventing errors and improving reliability. The schemas also guide the AI in generating structured, predictable responses.

---

## 3. Template Design Approach

The resume preview feature offers multiple templates to suit different professional needs.

- **Component-Based Templates**: Each resume template (`Modern`, `Classic`, `Creative`) is a separate React component located in `src/components/app/resume-preview.tsx`. This makes them easy to manage, modify, and extend.
- **Real-time Preview**: The `ResumePreview` component receives the `resumeData` state object as a prop. As the user edits the form, the state updates, causing the preview component to re-render instantly, providing a live preview of the final document.
- **Styling**: Templates are styled using a combination of Tailwind CSS for layout and structure, with specific style rules (either via inline JSX styles or a `<style jsx>` tag) for fine-tuned, template-specific aesthetics.

---

## 4. Performance Optimization Techniques

- **Server Components**: By leveraging Next.js Server Components by default, the amount of JavaScript sent to the client is minimized, leading to faster initial page loads.
- **Client Components (`'use client'`)**: Interactive UI elements are explicitly marked as Client Components, ensuring that JavaScript is only downloaded for the parts of the page that actually need it.
- **AI on the Server**: All expensive AI generation tasks are executed on the server via Genkit flows and Server Actions. The client only receives the final result, preventing the browser from being blocked by heavy computations.
- **Code Splitting**: Next.js automatically splits code by route, so users only download the code necessary for the page they are viewing.

---

## 5. Known Limitations and Future Enhancements

### Known Limitations

- **Local Storage Only**: The application currently saves resume data only to the browser's local storage. This means data is not synced across devices and can be lost if the user clears their browser data.
- **Text-Based File Upload**: The "Improve Your Resume" feature works best with `.txt` files. It does not currently parse more complex formats like `.pdf` or `.docx`.
- **Single Page Application**: The app is currently a single-page experience. More complex features might require routing to different pages.

### Future Enhancements

- **User Authentication & Cloud Storage**: Implement user accounts (e.g., using Firebase Authentication) to save resume data to a cloud database like Firestore. This would enable multi-device access and secure data backup.
- **Advanced File Parsing**: Integrate libraries to parse `.pdf` and `.docx` files, making the "Improve Your Resume" feature more robust.
- **More AI Features**:
  - **Interviewer Bot**: An AI-powered tool to practice interview questions based on the user's resume and target job.
  - **LinkedIn Profile Optimization**: Suggestions to align a user's LinkedIn profile with their resume.
- **Template Customization**: Allow users to further customize templates, such as changing colors, fonts, and section order.
- **Multi-Language Support**: Add support for generating resumes in different languages.
