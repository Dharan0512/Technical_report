import {useState,useEffect,useRef} from "react"


const useDebouncedSaveOld = ({
  initialValue,
  onSave,
  compareWith,
  keyName,
  delay = 2000
}) => {
  const [content, setContent] = useState({ [keyName]: initialValue });
  const [isFocused, setIsFocused] = useState(false);
  const didMount = useRef(false);
  const timeoutRef = useRef(null);
  const compareRef = useRef(compareWith); // store latest compareWith

  useEffect(() => {
    compareRef.current = compareWith; //  update on every render
  }, [compareWith]);

  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html || "";
    return div.textContent || div.innerText || "";
  };

  const handleChange = (value) => {
    if (value !== content[keyName]) {
      setContent((prev) => ({ ...prev, [keyName]: value }));
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      if (!didMount.current) return;
      const isEqual = stripHtml(compareRef?.current) === stripHtml(value);
      if (!isEqual) {
        onSave(value);
      }
    }, delay);
  };

  useEffect(() => {
    setContent({ [keyName]: initialValue });
    compareRef.current = compareWith;
    if (!didMount.current) didMount.current = true;
  }, [initialValue]);

  useEffect(() => {
     const handleKeyDown = (e) => {
    if (!isFocused) return;
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      onSave(content[keyName]);
    }
    if (e.key === "Tab") {
      e.preventDefault();
      onSave(content[keyName]);
    }
  };
  document.addEventListener("keydown", handleKeyDown);
  return () => {
    document.removeEventListener("keydown", handleKeyDown);
    clearTimeout(timeoutRef.current);
  };
  }, [content, onSave, keyName,isFocused]);

  return { content, handleChange,setIsFocused };
};

export const useDebouncedSave = ({
  initialValue,
  onSave,
  compareWith,
  keyName,
  delay = 2000
}) => {
  const [content, setContent] = useState({ [keyName]: initialValue });
  const [isFocused, setIsFocused] = useState(false);
  const didMount = useRef(false);
  const timeoutRef = useRef(null);
  const compareRef = useRef(compareWith);

  useEffect(() => {
    compareRef.current = compareWith;
  }, [compareWith]);

  //  Debounce happens *after* content[keyName] updates
  useEffect(() => {
    if (!didMount.current) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      const newValue = content[keyName];
      const isEqual =
        stripHtml(compareRef.current) === stripHtml(newValue);
      if (!isEqual) {
        onSave(newValue);
      }
    }, delay);

    return () => clearTimeout(timeoutRef.current);
  }, [content[keyName]]); // triggers when content changes

  const handleChange = (value) => {
    setContent((prev) => ({ ...prev, [keyName]: value }));
  };

  useEffect(() => {
    setContent({ [keyName]: initialValue });
    compareRef.current = compareWith;
    if (!didMount.current) didMount.current = true;
  }, [initialValue]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isFocused) return;
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        onSave(content[keyName]);
      }
      if (e.key === "Tab") {
        e.preventDefault();
        onSave(content[keyName]);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timeoutRef.current);
    };
  }, [content, onSave, keyName, isFocused]);

  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html || "";
    return div.textContent || div.innerText || "";
  };

  return { content, handleChange, setIsFocused };
};
