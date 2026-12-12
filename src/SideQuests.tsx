import { CardGallery, type GalleryItem } from './Work';
import { sideQuestPages } from './sideQuestData';
import './side-quests.css';

export const sideQuestsPath = '/side-quests';
const quests: GalleryItem[] = sideQuestPages.map(quest => ({ href: quest.path, title: quest.title, coverImage: quest.cover }));

export function SideQuests() {
  return <CardGallery items={quests} heading="Side Quests by Tiwalope" label="Side Quests" className="side-quests-gallery" />;
}
