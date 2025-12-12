let currentPage = 0;
const pageSize = 5;
let isLoading = false;
let lastPageReached = false;

// DOM Elements
const scrollBox = document.getElementById("scrollBox");
const postContainer = document.getElementById("postContainer");
const loader = document.getElementById("loader");

document.addEventListener("DOMContentLoaded", () => {
	// Initial load when the page is ready
	loadMorePosts();

	// Add scroll listener to the fixed-height container
	scrollBox.addEventListener("scroll", handleScroll);
});

/**
 * Handles the scroll event to check if the bottom is reached.
 */
function handleScroll() {
	// scrollHeight: total content height
	// scrollTop: distance scrolled from the top
	// clientHeight: visible height of the box (550px)
	// Check if the scroll position is within 100 pixels of the bottom.
	const isNearBottom = (scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight - 100);

	if (isNearBottom) {
		loadMorePosts();
	}
}

/**
 * Fetches the next page of posts from the API.
 */
function loadMorePosts() {
	if (isLoading || lastPageReached) return;

	isLoading = true;
	loader.classList.remove("hidden");
	loader.innerHTML = "Loading...";

	const token = localStorage.getItem("token");

	fetch(`/api/post/listall-post?page=${currentPage}&size=${pageSize}`, {
		headers: {
			"Authorization": `Bearer ${token}`
		}
	})
		.then(handleResponse) // Use a dedicated function for response handling
		.then(data => {

			// Check for empty content or missing structure
			if (!data || !data.content || data.content.length === 0) {
				lastPageReached = true;
				loader.innerHTML = "<b>No more posts</b>";
				return;
			}

			renderPosts(data.content);
			currentPage++;
		})
		.catch(error => {
			console.error("Post loading error:", error);
			// Error message already set in handleResponse or will remain 'Loading...' if network failed
		})
		.finally(() => {
			isLoading = false;
			// Hide loader only if we reached the end successfully or are ready for the next load
			if (!lastPageReached && loader.innerHTML === "Loading...") {
				loader.classList.add("hidden");
			}
		});
}

/**
 * Checks HTTP status and handles errors before parsing JSON.
 * @param {Response} res 
 */
function handleResponse(res) {
	if (res.ok) {
		return res.json();
	}

	// Handle specific errors for user feedback
	if (res.status === 403 || res.status === 401) {
		lastPageReached = true; // Stop loading attempts
		loader.innerHTML = '<b>Session expired or Unauthorized. Please log in.</b>';
		// Optional: window.location.href = "/login";
	} else {
		lastPageReached = true;
		loader.innerHTML = `<b>Error fetching posts: ${res.status} ${res.statusText}</b>`;
	}

	// Crucial: Throw an error to skip the subsequent .then() block
	throw new Error(`HTTP error! status: ${res.status}`);
}

/**
 * Renders the fetched posts into the DOM.
 * @param {Array<Object>} posts - The list of post DTOs.
 */
function renderPosts(posts) {
	const fragment = document.createDocumentFragment();

	posts.forEach(p => {
		const div = document.createElement("div");
		div.classList.add("postCard");

		// Format date better for display
		const postDate = new Date(p.postCreatedAt).toLocaleDateString('en-US', {
			year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
		});

		div.innerHTML = `
            <div class="postHeader">
                <span class="username" onclick="openUser('${p.userId}')">${p.username}</span>
                <span class="date">${postDate}</span>
            </div>
            <div class="postContent">${p.content}</div>
        `;

		fragment.appendChild(div);
	});

	postContainer.appendChild(fragment);
}

/**
 * Navigation function for user profile.
 * @param {string | number} userId 
 */
function openUser(userId) {
	// This is the correct way to navigate in Thymeleaf/Spring MVC
	window.location.href = `/user-posts/${userId}`;

	const token = localStorage.getItem("token");

	fetch(`/api/post/listall-post/{userId}`, {
		headers: {
			"Authorization": `Bearer ${token}`
		}
	})
}