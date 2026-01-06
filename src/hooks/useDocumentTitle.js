// src/hooks/useDocumentTitle.js
import { useEffect } from "react";

/* ======================================================
  Custom Hook: useDocumentTitle
  - Ye hook React component ke title ko dynamically change karta hai
  - title = aapka string jo aap browser tab me dikhana chahte ho
====================================================== */
const useDocumentTitle = (title) => {
  
  useEffect(() => {
    // useEffect ka kaam: side effects run karna React me
    // Yaha hum document.title set kar rahe hain
    document.title = title;

    // Cleanup optional (agar aapko previous title wapas chahiye)
    return () => {
      // document.title = "React App"; // default title restore karne ke liye
    };
  }, [title]); // dependency array: jab title change ho, ye effect run hoga
};

export default useDocumentTitle;
