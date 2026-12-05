import React, { useEffect } from "react";
import styles from "./App.module.css";

const photoSite = "https://photos.yashkathe.dev";

function App() {
	useEffect(() => {
		const redirect = window.setTimeout(() => {
			window.location.replace(photoSite);
		}, 5000);

		return () => window.clearTimeout(redirect);
	}, []);

	return (
		<main className={styles.page}>
			<div className={styles.content}>
				<h1>I stopped maintaining this website</h1>
				<p className={styles.message}>
					Maybe you could look at my photography?!
				</p>
				<a className={styles.link} href={photoSite}>
					photos.yashkathe.dev ↗
				</a>
				<div className={styles.redirect} role="status" aria-live="polite">
					<svg className={styles.progress} viewBox="0 0 36 36" aria-hidden="true">
						<circle className={styles.track} cx="18" cy="18" r="15" />
						<circle className={styles.fill} cx="18" cy="18" r="15" />
					</svg>
					<p>
						Redirecting to <a href={photoSite}>photos.yashkathe.dev</a>
					</p>
				</div>
			</div>
		</main>
	);
}

export default App;
