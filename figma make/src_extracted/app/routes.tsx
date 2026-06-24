import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomeLayout } from "./components/HomeLayout";
import { HomePage } from "./pages/HomePage";
import { AffPage } from "./pages/AffPage";
import { ArchivePage } from "./pages/ArchivePage";
import { ArchivePageV2 } from "./pages/ArchivePageV2";
import { FilmListArchivePage } from "./pages/FilmListArchivePage";
import { FilmListArchivePageV2 } from "./pages/FilmListArchivePageV2";
import { FilmFestivalPage } from "./pages/FilmFestivalPage";
import { FilmJuniorPage } from "./pages/FilmJuniorPage";
import { PastEditionsPage } from "./pages/PastEditionsPage";
import { FilmListingPage } from "./pages/FilmListingPage";
import { ProgramPage } from "./pages/ProgramPage";
import { CompetitiveSectionsPage } from "./pages/CompetitiveSectionsPage";
import { ThematicSectionsPage } from "./pages/ThematicSectionsPage";
import { ThematicSectionDetailPage } from "./pages/ThematicSectionDetailPage";
import { DocTalksPage } from "./pages/DocTalksPage";
import { AuthorPortraitPage } from "./pages/AuthorPortraitPage";
import { ConcertsPage } from "./pages/ConcertsPage";
import { ExhibitionsPage } from "./pages/ExhibitionsPage";
import { FilmDetailPage } from "./pages/FilmDetailPage";
import { FilmDetailDocTalkPage } from "./pages/FilmDetailDocTalkPage";
import { DocTalkDetailPage } from "./pages/DocTalkDetailPage";
import { AuthorPortraitDetailPage } from "./pages/AuthorPortraitDetailPage";
import { ConcertDetailPage } from "./pages/ConcertDetailPage";
import { ExhibitionDetailPage } from "./pages/ExhibitionDetailPage";
import { DocSchoolPage } from "./pages/DocSchoolPage";
import { FilmDetailDocSchoolPage } from "./pages/FilmDetailDocSchoolPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "aff", Component: AffPage },
      { path: "program", Component: ProgramPage },
      { path: "filme", Component: FilmListingPage },
      { path: "film/:id", Component: FilmDetailPage },
      { path: "film/:id/qa", Component: FilmDetailPage },
      { path: "film/:id/doctalk", Component: FilmDetailDocTalkPage },
      { path: "film/:id/docschool", Component: FilmDetailDocSchoolPage },
      { path: "sectiuni-competitionale", Component: CompetitiveSectionsPage },
      { path: "sectiuni-tematice", Component: ThematicSectionsPage },
      { path: "sectiuni-tematice/:id", Component: ThematicSectionDetailPage },
      { path: "sectiuni/:id", Component: ThematicSectionDetailPage },
      { path: "competitie/:id", Component: CompetitiveSectionsPage },
      { path: "doctalks", Component: DocTalksPage },
      { path: "doctalks/:id", Component: DocTalkDetailPage },
      { path: "portret-de-autor", Component: AuthorPortraitPage },
      { path: "portret-de-autor/:id", Component: AuthorPortraitDetailPage },
      { path: "concerte", Component: ConcertsPage },
      { path: "concerte/:id", Component: ConcertDetailPage },
      { path: "expozitii", Component: ExhibitionsPage },
      { path: "expozitii/:id", Component: ExhibitionDetailPage },
      { path: "docschool", Component: DocSchoolPage },
      { path: "bilete", Component: AffPage },
      { path: "stiri", Component: HomePage },
      { path: "stiri/:id", Component: HomePage },
      { path: "media", Component: HomePage },
      { path: "media/:id", Component: HomePage },
      { path: "parteneri", Component: AffPage },
      { path: "juriu", Component: AffPage },
      { path: "editii-trecute", Component: ArchivePageV2 },
      { path: "editii-trecute-v1", Component: ArchivePage },
      { path: "editii-trecute/:year", Component: FilmListArchivePageV2 },
      { path: "editii-trecute/:year/v1", Component: FilmListArchivePage },
    ],
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "festival", Component: FilmFestivalPage },
      { path: "junior", Component: FilmJuniorPage },
      { path: "editii-trecute-old", Component: PastEditionsPage },
      { path: "filme/:year", Component: FilmListingPage },
    ],
  },
]);