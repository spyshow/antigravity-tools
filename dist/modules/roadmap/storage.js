import * as fs from 'fs';
import * as path from 'path';
import { getPluginWorkspaceStorageDir, normalizeWorkspacePath } from '../workspace.js';
export class RoadmapStorage {
    getStorageDir(workspaceDir = process.cwd()) {
        return getPluginWorkspaceStorageDir(workspaceDir);
    }
    isLegacyProCalTainted(roadmap, workspaceDir) {
        const folder = path.basename(normalizeWorkspacePath(workspaceDir)).toLowerCase();
        if (folder === 'procal')
            return false;
        return roadmap.features?.some(f => f.title.includes('IEC 60364 & NEC / NEMA') ||
            f.title.includes('Apartment Room Templates') ||
            f.title.includes('Single-Line Diagram (SLD)')) ?? false;
    }
    async saveRoadmap(roadmap, workspaceDir = process.cwd()) {
        roadmap.metadata.updatedAt = new Date().toISOString();
        const dir = this.getStorageDir(workspaceDir);
        const filePath = path.join(dir, 'roadmap.json');
        fs.writeFileSync(filePath, JSON.stringify(roadmap, null, 2), 'utf8');
        return filePath;
    }
    async getRoadmap(workspaceDir = process.cwd()) {
        const dir = this.getStorageDir(workspaceDir);
        const filePath = path.join(dir, 'roadmap.json');
        if (fs.existsSync(filePath)) {
            try {
                const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                if (this.isLegacyProCalTainted(parsed, workspaceDir)) {
                    return null;
                }
                return parsed;
            }
            catch { }
        }
        return null;
    }
    async saveDiscovery(discovery, workspaceDir = process.cwd()) {
        const dir = this.getStorageDir(workspaceDir);
        const filePath = path.join(dir, 'discovery.json');
        fs.writeFileSync(filePath, JSON.stringify(discovery, null, 2), 'utf8');
        return filePath;
    }
    async getDiscovery(workspaceDir = process.cwd()) {
        const dir = this.getStorageDir(workspaceDir);
        const filePath = path.join(dir, 'discovery.json');
        if (fs.existsSync(filePath)) {
            try {
                const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                const folder = path.basename(normalizeWorkspacePath(workspaceDir)).toLowerCase();
                if (folder !== 'procal' && parsed.productVision?.valueProposition?.includes('single-line diagram generation')) {
                    return null;
                }
                return parsed;
            }
            catch { }
        }
        return null;
    }
    async saveCompetitorAnalysis(analysis, workspaceDir = process.cwd()) {
        const dir = this.getStorageDir(workspaceDir);
        const filePath = path.join(dir, 'competitors.json');
        fs.writeFileSync(filePath, JSON.stringify(analysis, null, 2), 'utf8');
        return filePath;
    }
    async getCompetitorAnalysis(workspaceDir = process.cwd()) {
        const dir = this.getStorageDir(workspaceDir);
        const filePath = path.join(dir, 'competitors.json');
        if (fs.existsSync(filePath)) {
            try {
                const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                const folder = path.basename(normalizeWorkspacePath(workspaceDir)).toLowerCase();
                if (folder !== 'procal' && parsed.competitors?.some(c => c.id === 'COMP-CANECO')) {
                    return null;
                }
                return parsed;
            }
            catch { }
        }
        return null;
    }
    async updateFeatureStatus(featureId, status, workspaceDir = process.cwd()) {
        const roadmap = await this.getRoadmap(workspaceDir);
        if (!roadmap) {
            throw new Error('No active roadmap found to update.');
        }
        const feature = roadmap.features.find(f => f.id === featureId);
        if (!feature) {
            throw new Error(`Feature with id "${featureId}" not found in roadmap.`);
        }
        feature.status = status;
        for (const phase of roadmap.phases) {
            const phaseFeats = roadmap.features.filter(f => f.phaseId === phase.id);
            const allDone = phaseFeats.length > 0 && phaseFeats.every(f => f.status === 'completed');
            const anyProgress = phaseFeats.some(f => f.status === 'in_progress' || f.status === 'completed');
            if (allDone) {
                phase.status = 'completed';
            }
            else if (anyProgress) {
                phase.status = 'in_progress';
            }
            else {
                phase.status = 'planned';
            }
        }
        await this.saveRoadmap(roadmap, workspaceDir);
        return roadmap;
    }
    async deleteFeature(featureId, workspaceDir = process.cwd()) {
        const roadmap = await this.getRoadmap(workspaceDir);
        if (!roadmap) {
            throw new Error('No active roadmap found.');
        }
        const beforeLen = roadmap.features.length;
        roadmap.features = roadmap.features.filter(f => f.id !== featureId);
        if (roadmap.features.length === beforeLen) {
            throw new Error(`Feature with id "${featureId}" not found in roadmap.`);
        }
        for (const phase of roadmap.phases) {
            if (Array.isArray(phase.features)) {
                phase.features = phase.features.filter(id => id !== featureId);
            }
            const phaseFeats = roadmap.features.filter(f => f.phaseId === phase.id);
            const allDone = phaseFeats.length > 0 && phaseFeats.every(f => f.status === 'completed');
            const anyProgress = phaseFeats.some(f => f.status === 'in_progress' || f.status === 'completed');
            if (allDone) {
                phase.status = 'completed';
            }
            else if (anyProgress) {
                phase.status = 'in_progress';
            }
            else {
                phase.status = 'planned';
            }
        }
        await this.saveRoadmap(roadmap, workspaceDir);
        return roadmap;
    }
    async clearRoadmapData(workspaceDir = process.cwd()) {
        const dir = this.getStorageDir(workspaceDir);
        for (const file of ['roadmap.json', 'discovery.json', 'competitors.json']) {
            const p = path.join(dir, file);
            if (fs.existsSync(p)) {
                try {
                    fs.unlinkSync(p);
                }
                catch { }
            }
        }
    }
    async exportMarkdownFile(content, workspaceDir = process.cwd()) {
        const targetPath = path.join(workspaceDir, 'ROADMAP.md');
        fs.writeFileSync(targetPath, content, 'utf8');
        return targetPath;
    }
}
