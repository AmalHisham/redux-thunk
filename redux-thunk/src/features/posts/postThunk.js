
export const fetchPosts = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: "posts/fetchStart" });

      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();

      dispatch({ type: "posts/fetchSuccess", payload: data });
    } catch (error) {
      dispatch({ type: "posts/fetchError", payload: error.message });
    }
  };
};