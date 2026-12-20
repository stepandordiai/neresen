import type { MetadataRoute } from "next";
import projects from "@/data/projects.json";
import { BASE_URL } from "@/lib/constants";

const staticPaths = ["", "/o-nas", "/kontakt", "/projekty", "/gdpr"];

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		...staticPaths.map((path) => ({ url: `${BASE_URL}${path}` })),
		...projects.map((p) => ({ url: `${BASE_URL}/projekty/${p.id}` })),
	];
}
