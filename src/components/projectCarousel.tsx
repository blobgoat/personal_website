import {
    createButtonCarousel,
    type ButtonCarouselInstance,
    type ButtonCarouselOptions,
} from "button-carousel";

export default function ProjectCarousel(config: ButtonCarouselOptions): ButtonCarouselInstance {
    return createButtonCarousel(config);

}
