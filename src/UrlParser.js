/**
 *｜--------------------------------------------------------------------------
 *｜Author     : 1045998323@qq.com
 *｜Class      : UrlParser
 *｜CreateTime ：2024/12/13 15:36
 *｜UpdateTime : 2025/12/27 15:36
 *｜Notes      : URL解析器类
 *｜--------------------------------------------------------------------------
 */

/**
 * URL解析器类
 * 用于解析URL的各个组成部分，兼容H5和APP环境
 */
class UrlParser {
    /**
     * 构造函数
     * @param {string} url - 要解析的URL字符串
     */
    constructor(url) {
        if (!url) {
            // #ifdef H5
            // url = window.location.href;
            // #endif
            // #ifdef APP-PLUS
            // APP环境下需要传入URL
            // #endif
        }

        this.url = url;
        this.parsedData = this.parseUrl(url);
    }

    /**
     * 内部私有方法：解析查询字符串 key=value&k2=v2
     * @param {string} queryString - 不带 ? 的查询字符串
     * @returns {Object} 解析后的对象
     */
    _parseQueryString(queryString) {
        const params = {};
        if (!queryString) return params;

        queryString.split('&').forEach(pair => {
            const [key, value] = pair.split('=');
            if (key) {
                params[decodeURIComponent(key)] = value ? decodeURIComponent(value) : '';
            }
        });
        return params;
    }

    /**
     * 解析URL，包括协议、域名、路径、查询参数以及hash部分
     * @param {string} urlString - 要解析的URL字符串
     * @returns {Object} - 包含URL各部分信息的对象
     */
    parseUrl(urlString) {
        if (typeof urlString !== 'string') {
            throw new Error('URL必须是字符串');
        }

        const result = {
            isValid: false,
            origin: '',
            protocol: '',
            hostname: '',
            port: '',
            pathname: '',
            search: '',
            searchParams: {},
            hash: '',
            hashPath: '',
            hashQuery: '',
            hashParams: {},
            params: {}
        };

        if (!urlString || urlString.trim() === '') {
            return result;
        }

        try {
            let urlToParse = urlString.trim();

            // 1. 提取协议和域名 (处理完整URL)
            const protocolMatch = urlToParse.match(/^https?:\/\//);
            if (protocolMatch) {
                result.isValid = true;
                result.protocol = protocolMatch[0];
                urlToParse = urlToParse.substring(result.protocol.length);

                const hostMatch = urlToParse.match(/^([^/?#]*)/);
                if (hostMatch) {
                    const host = hostMatch[1];
                    const [hostname, port] = host.split(':');
                    result.hostname = hostname;
                    result.port = port || '';
                    result.origin = result.protocol + host;
                    urlToParse = urlToParse.substring(host.length);
                }
            } else {
                // 相对路径或无效协议，视为有效性 false，但继续解析后续部分
                result.isValid = false;
            }

            // 2. 提取路径 (Pathname)
            // 逻辑统一：截取到第一个 ? 或 # 之前的所有内容作为路径
            const pathEndIndex = urlToParse.search(/[?#]/);
            if (pathEndIndex !== -1) {
                result.pathname = urlToParse.substring(0, pathEndIndex);
                urlToParse = urlToParse.substring(pathEndIndex);
            } else {
                result.pathname = urlToParse;
                urlToParse = '';
            }

            // 3. 提取查询参数 (Search)
            if (urlToParse.startsWith('?')) {
                const searchEndIndex = urlToParse.indexOf('#');
                const searchStr = searchEndIndex !== -1
                    ? urlToParse.substring(0, searchEndIndex)
                    : urlToParse;

                result.search = searchStr;
                result.searchParams = this._parseQueryString(searchStr.substring(1));

                urlToParse = searchEndIndex !== -1
                    ? urlToParse.substring(searchEndIndex)
                    : '';
            }

            // 4. 提取Hash及其参数
            if (urlToParse.startsWith('#')) {
                result.hash = urlToParse;
                const hashContent = urlToParse.substring(1);
                const [hashPath, hashQuery] = hashContent.split('?');

                result.hashPath = hashPath;

                if (hashQuery !== undefined) {
                    result.hashQuery = '?' + hashQuery;
                    result.hashParams = this._parseQueryString(hashQuery);
                }
            }

            // 5. 合并参数 (Hash参数覆盖Search参数)
            result.params = { ...result.searchParams, ...result.hashParams };

            return result;

        } catch (error) {
            console.error('URL解析错误:', error);
            result.isValid = false;
            return result;
        }
    }

    /**
     * 获取解析后的数据
     */
    getData() {
        return this.parsedData;
    }

    get(field) {
        return this.parsedData[field];
    }

    isValid() {
        return this.parsedData.isValid;
    }

    getSearchParams(key) {
        return key ? this.parsedData.searchParams[key] : this.parsedData.searchParams;
    }

    getHashParams(key) {
        return key ? this.parsedData.hashParams[key] : this.parsedData.hashParams;
    }

    getParams(key) {
        return key ? this.parsedData.params[key] : this.parsedData.params;
    }

    getHashPath() {
        return this.parsedData.hashPath;
    }

    getHash() {
        return this.parsedData.hash;
    }

    getHostname() {
        return this.parsedData.hostname;
    }

    getProtocol() {
        return this.parsedData.protocol;
    }

    getPort() {
        return this.parsedData.port;
    }

    getOrigin() {
        return this.parsedData.origin;
    }

    getParam(key) {
        return this.getParams(key);
    }

    getPathname() {
        return this.parsedData.pathname;
    }

    getSearch() {
        return this.parsedData.search;
    }

    getHashQuery() {
        return this.parsedData.hashQuery;
    }

    /**
     * 设置或更新searchParams中的参数
     * 支持链式调用
     */
    setSearchParam(key, value) {
        if (key && typeof key === 'object') {
            Object.assign(this.parsedData.searchParams, key);
        } else if (typeof key === 'string') {
            this.parsedData.searchParams[key] = value;
        }

        this._updateParamsAndSearchString();
        return this;
    }

    /**
     * 删除searchParams中的指定参数
     * 支持链式调用
     */
    removeSearchParam(key) {
        if (typeof key === 'string' && Object.prototype.hasOwnProperty.call(this.parsedData.searchParams, key)) {
            delete this.parsedData.searchParams[key];
            this._updateParamsAndSearchString();
        }
        return this;
    }

    /**
     * 内部方法：同时更新 params 和 search 字符串
     * @private
     */
    _updateParamsAndSearchString() {
        // 更新合并后的 params (利用展开运算符合并，hash优先)
        this.parsedData.params = {
            ...this.parsedData.searchParams,
            ...this.parsedData.hashParams
        };

        // 更新 search 字符串
        const entries = Object.entries(this.parsedData.searchParams);
        if (entries.length > 0) {
            const paramsPair = entries.map(([k, v]) =>
                `${encodeURIComponent(k)}=${encodeURIComponent(v)}`
            );
            this.parsedData.search = '?' + paramsPair.join('&');
        } else {
            this.parsedData.search = '';
        }
    }

    /**
     * 构建完整的URL字符串
     */
    toString() {
        const { protocol, hostname, port, pathname, search, hash } = this.parsedData;
        let url = '';

        if (protocol && hostname) {
            url += `${protocol}${hostname}${port ? ':' + port : ''}`;
        }

        url += pathname || '';
        url += search || '';
        url += hash || '';

        return url;
    }
}

export default UrlParser;
