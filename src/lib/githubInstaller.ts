import { BaseWebInstaller } from "./baseWebInstaller";
import type { GithubInfo } from "./githubInfo";

export class GithubInstaller extends BaseWebInstaller {
  private _repo: GithubInfo;

  constructor(repo: GithubInfo, name: string) {
    super(name);
    this._repo = repo;
  }

  protected async getDownloadUrl(version: string): Promise<string> {
    let latest_release = await this._repo.getLatest();

    if(latest_release === null){throw new Error("Get latest realease failed")}
    return this._repo.getDownloadLink(latest_release);
  }

  public getTargetVersion(): Promise<string | null> {
    return this._repo.getLatest();
  }
}
