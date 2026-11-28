/**
 * Heading font of the public site and the sign-in/sign-up screens (ADR-0052). Imported only by the layouts of those
 * pages, so its @font-face rules land in their lazy chunks' CSS and never in the entry stylesheet the consoles load.
 */
import "@fontsource-variable/lora/wght.css";
