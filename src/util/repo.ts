import * as path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import pkg from '../../package.json' with {type: 'json'};

// Promisified execFile().
const execFileAsync = promisify(execFile);

// Info about the current Git state.
export interface GitInfo {
  branch: string;
  count: number;
  hash: string;
  shortHash: string;
  date: Date;
};

// Contains the repository info plus basic package info.
export interface RepoInfo {
  name: string;
  version: string;
  repoCommitBase: string | null;
  repoInfo: GitInfo | null;
};

/**
 * Runs an external Git command and returns its result.
 */
async function runGit(gitDir: string, args: string[]): Promise<string> {
  const gitArgs = [`--git-dir=${gitDir}`, ...args];
  const {stdout} = await execFileAsync('git', gitArgs, {encoding: 'utf8'});
  return stdout.trim();
}

/**
 * Returns information on the current state of the Git directory.
 */
async function getGitRepoInfo(gitDir: string): Promise<GitInfo> {
  const [branch, count, hash, date] = await Promise.all([
    runGit(gitDir, ['describe', '--all']),
    runGit(gitDir, ['rev-list', 'HEAD', '--count']),
    runGit(gitDir, ['rev-parse', 'HEAD']),
    runGit(gitDir, ['log', '-n', '1', '--date=rfc2822', '--pretty=format:%cd'])
  ])
  return {
    branch: branch.replace(/^heads\//, ''),
    count: Number(count),
    hash,
    shortHash: hash.slice(0, 7),
    date: new Date(date),
  };
}

/**
 * Returns the base URL for repository links.
 */
function getRepoBase(url: string): string | null {
  const matches = url.match(/git\+(.+?)\.git/);
  if (matches == null) {
    return null;
  }
  return matches[1];
}

/**
 * Returns relevant info from the project package.
 */
function getPackageInfo() {
  const {name, version, repository} = pkg;
  const repoBase = getRepoBase(repository.url);
  const repoCommitBase = `${repoBase}/commit/`;
  return {
    name,
    version,
    repoCommitBase,
  };
}

/**
 * Returns information about the current state of the repo.
 * 
 * Used by the sidebar to display the version number.
 */
export async function getRepoInfo(): Promise<RepoInfo> {
  const pkgInfo = getPackageInfo();
  const pkgSubset = {
    ...pkgInfo,
    repoInfo: null,
  };
  try {
    const gitDir = path.resolve(import.meta.dirname, '..', '..', '.git');
    const repoInfo = await getGitRepoInfo(gitDir);
    return {
      ...pkgSubset,
      repoInfo,
    };
  }
  catch {
    return pkgSubset;
  }
}
