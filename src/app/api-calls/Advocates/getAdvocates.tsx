export const getAdvocates = async() => {
    try {
        const response = await fetch("/api/advocates");
        return await response.json();
    
      } catch (error) {
        console.error("Error loading advocates:", error);
      }
}